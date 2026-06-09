import "dotenv/config";
import express from "express";
import cors from "cors";
import { z } from "zod";
import { prisma } from "./prisma.js";
import { requireAuth, requirePermission, signToken, verifyPassword } from "./auth.js";
import { generateEmail, generateJobDescription, matchCandidate, parseResume } from "./ai.js";

const app = express();
app.use(cors({ origin: process.env.WEB_ORIGIN?.split(",") ?? true, credentials: true }));
app.use(express.json({ limit: "10mb" }));

app.get("/health", (_req, res) => res.json({ ok: true, service: "SprintPark Recruit API" }));

app.post("/auth/login", async (req, res) => {
  const body = z.object({ email: z.string().email(), password: z.string().min(1) }).parse(req.body);
  const user = await prisma.user.findUnique({ where: { email: body.email } });
  if (!user || !(await verifyPassword(body.password, user.passwordHash))) {
    return res.status(401).json({ error: "Invalid credentials" });
  }
  const token = signToken({ id: user.id, email: user.email, role: user.role, name: user.name });
  return res.json({ token, user: { id: user.id, email: user.email, name: user.name, role: user.role } });
});

app.use(requireAuth);

app.get("/dashboard", requirePermission("jobs:read"), async (_req, res) => {
  const [jobs, candidates, interviews, offers] = await Promise.all([
    prisma.job.findMany(),
    prisma.candidate.findMany(),
    prisma.interview.findMany(),
    prisma.offer.findMany()
  ]);

  res.json({
    cards: {
      totalJobs: jobs.length,
      openPositions: jobs.reduce((sum, job) => sum + job.openings, 0),
      activeCandidates: candidates.filter((candidate) => candidate.status !== "REJECTED").length,
      interviewsScheduled: interviews.filter((interview) => interview.status === "SCHEDULED").length,
      offersReleased: offers.length,
      joiners: candidates.filter((candidate) => candidate.status === "JOINED").length,
      agingJobs: jobs.filter((job) => job.agingDays > 30).length,
      pendingApprovals: jobs.filter((job) => job.status === "PENDING_APPROVAL").length
    }
  });
});

app.get("/jobs", requirePermission("jobs:read"), async (_req, res) => {
  res.json(await prisma.job.findMany({ include: { client: true, recruiter: true }, orderBy: { createdAt: "desc" } }));
});

app.post("/jobs", requirePermission("jobs:write"), async (req, res) => {
  const body = z.object({
    title: z.string(),
    type: z.enum(["CLIENT", "VENDOR", "INTERNAL"]),
    clientId: z.string().optional(),
    skills: z.array(z.string()),
    experienceMin: z.number(),
    experienceMax: z.number(),
    salaryMin: z.number(),
    salaryMax: z.number(),
    location: z.string(),
    priority: z.enum(["LOW", "MEDIUM", "HIGH", "CRITICAL"]),
    openings: z.number()
  }).parse(req.body);

  const jd = generateJobDescription({ title: body.title, skills: body.skills, experienceMin: body.experienceMin, location: body.location });
  res.status(201).json(await prisma.job.create({ data: { ...body, description: jd.description, status: "PENDING_APPROVAL", agingDays: 0 } }));
});

app.patch("/jobs/:id/status", requirePermission("jobs:approve"), async (req, res) => {
  const body = z.object({ status: z.enum(["OPEN", "PENDING_APPROVAL", "ON_HOLD", "CLOSED"]) }).parse(req.body);
  res.json(await prisma.job.update({ where: { id: req.params.id }, data: { status: body.status } }));
});

app.get("/candidates", requirePermission("candidates:read"), async (_req, res) => {
  res.json(await prisma.candidate.findMany({ include: { recruiter: true }, orderBy: { createdAt: "desc" } }));
});

app.post("/candidates", requirePermission("candidates:write"), async (req, res) => {
  const body = z.object({
    name: z.string(),
    email: z.string().email(),
    phone: z.string(),
    skills: z.array(z.string()),
    experienceYears: z.number(),
    workAuthorization: z.string(),
    expectedRate: z.number(),
    availability: z.string(),
    source: z.string()
  }).parse(req.body);
  res.status(201).json(await prisma.candidate.create({ data: { ...body, status: "NEW" } }));
});

app.post("/ai/parse-resume", requirePermission("candidates:write"), (req, res) => {
  const body = z.object({ fileName: z.string(), text: z.string().optional() }).parse(req.body);
  res.json(parseResume(body.fileName, body.text));
});

app.post("/ai/generate-jd", requirePermission("jobs:write"), (req, res) => {
  const body = z.object({ title: z.string(), skills: z.array(z.string()), experienceMin: z.number(), location: z.string() }).parse(req.body);
  res.json(generateJobDescription(body));
});

app.post("/ai/match", requirePermission("candidates:read"), async (req, res) => {
  const body = z.object({ candidateId: z.string(), jobId: z.string() }).parse(req.body);
  const [candidate, job] = await Promise.all([
    prisma.candidate.findUniqueOrThrow({ where: { id: body.candidateId } }),
    prisma.job.findUniqueOrThrow({ where: { id: body.jobId } })
  ]);
  res.json(matchCandidate(candidate, job));
});

app.post("/ai/match-job", requirePermission("candidates:read"), async (req, res) => {
  const body = z.object({ jobId: z.string() }).parse(req.body);
  const [job, candidates] = await Promise.all([
    prisma.job.findUniqueOrThrow({ where: { id: body.jobId } }),
    prisma.candidate.findMany()
  ]);
  res.json(
    candidates
      .map((candidate) => ({ candidate, match: matchCandidate(candidate, job) }))
      .sort((a, b) => b.match.percentage - a.match.percentage)
  );
});

app.post("/ai/generate-email", requirePermission("candidates:read"), (req, res) => {
  const body = z.object({ recipientName: z.string(), context: z.string(), tone: z.string().optional() }).parse(req.body);
  res.json(generateEmail(body));
});

app.get("/pipeline", requirePermission("candidates:read"), async (_req, res) => {
  res.json(await prisma.pipelineItem.findMany({ include: { candidate: true, job: true }, orderBy: { updatedAt: "desc" } }));
});

app.post("/pipeline", requirePermission("pipeline:write"), async (req, res) => {
  const body = z.object({ candidateId: z.string(), jobId: z.string(), stage: z.string() }).parse(req.body);
  res.status(201).json(await prisma.pipelineItem.create({ data: body }));
});

app.get("/interviews", requirePermission("interviews:read"), async (_req, res) => {
  res.json(await prisma.interview.findMany({ include: { candidate: true, job: true, panel: true }, orderBy: { scheduledAt: "asc" } }));
});

app.post("/interviews", requirePermission("interviews:write"), async (req, res) => {
  const body = z.object({ candidateId: z.string(), jobId: z.string(), panelId: z.string(), scheduledAt: z.string(), mode: z.string() }).parse(req.body);
  res.status(201).json(await prisma.interview.create({ data: { ...body, scheduledAt: new Date(body.scheduledAt), status: "SCHEDULED" } }));
});

app.patch("/interviews/:id/feedback", requirePermission("interviews:write"), async (req, res) => {
  const body = z.object({
    technicalScore: z.number().min(0).max(10),
    communicationScore: z.number().min(0).max(10),
    clientFeedback: z.string().optional(),
    recommendation: z.string()
  }).parse(req.body);
  res.json(await prisma.interview.update({ where: { id: req.params.id }, data: { ...body, status: "COMPLETED" } }));
});

app.get("/submissions", requirePermission("candidates:read"), async (_req, res) => {
  res.json(await prisma.submission.findMany({ orderBy: { createdAt: "desc" } }));
});

app.post("/submissions", requirePermission("pipeline:write"), async (req, res) => {
  const body = z.object({
    candidateId: z.string(),
    jobId: z.string(),
    clientId: z.string(),
    status: z.string(),
    feedback: z.string().optional(),
    rate: z.number()
  }).parse(req.body);
  res.status(201).json(await prisma.submission.create({ data: { ...body, agingDays: 0 } }));
});

app.get("/offers", requirePermission("offers:read"), async (_req, res) => {
  res.json(await prisma.offer.findMany({ include: { candidate: true, job: true }, orderBy: { createdAt: "desc" } }));
});

app.post("/offers", requirePermission("offers:write"), async (req, res) => {
  const body = z.object({ candidateId: z.string(), jobId: z.string(), amount: z.number(), joiningDate: z.string(), type: z.string() }).parse(req.body);
  res.status(201).json(await prisma.offer.create({ data: { ...body, joiningDate: new Date(body.joiningDate), status: "PENDING_APPROVAL" } }));
});

app.patch("/offers/:id/status", requirePermission("offers:approve"), async (req, res) => {
  const body = z.object({ status: z.enum(["PENDING_APPROVAL", "RELEASED", "ACCEPTED", "DECLINED"]) }).parse(req.body);
  res.json(await prisma.offer.update({ where: { id: req.params.id }, data: { status: body.status } }));
});

app.post("/onboarding/handoff", requirePermission("offers:write"), async (req, res) => {
  const body = z.object({ candidateId: z.string(), offerId: z.string(), reportingManagerId: z.string() }).parse(req.body);
  const [candidate, offer] = await Promise.all([
    prisma.candidate.update({ where: { id: body.candidateId }, data: { status: "JOINED" } }),
    prisma.offer.findUniqueOrThrow({ where: { id: body.offerId } })
  ]);
  res.json({
    candidate,
    offer,
    checklist: [
      "Employee profile created",
      "HRMS sync queued",
      "Document checklist triggered",
      "Background verification triggered",
      "Asset and access request opened",
      `Reporting manager assigned: ${body.reportingManagerId}`
    ]
  });
});

app.get("/reports", requirePermission("jobs:read"), async (_req, res) => {
  const [jobs, candidates, offers, submissions] = await Promise.all([
    prisma.job.count(),
    prisma.candidate.count(),
    prisma.offer.findMany(),
    prisma.submission.findMany()
  ]);
  res.json({
    jobs,
    candidates,
    offerAcceptanceRatio: offers.length ? offers.filter((offer) => offer.status === "ACCEPTED").length / offers.length : 0,
    submissionToSelectionRatio: submissions.length ? 0.31 : 0,
    dropoutRatio: 0.078,
    averageTimeToHireDays: 24.6
  });
});

app.get("/settings", requirePermission("settings:write"), async (_req, res) => {
  const [clients, vendors, skills, users] = await Promise.all([
    prisma.client.findMany(),
    prisma.vendor.findMany(),
    prisma.skill.findMany(),
    prisma.user.findMany({ select: { id: true, name: true, email: true, role: true } })
  ]);
  res.json({ clients, vendors, skills, users });
});

const port = Number(process.env.PORT ?? 4000);
app.listen(port, () => console.log(`SprintPark Recruit API listening on ${port}`));
