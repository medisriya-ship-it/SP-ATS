import bcrypt from "bcryptjs";
import { PrismaClient, Role } from "@prisma/client";

const prisma = new PrismaClient();
const passwordHash = await bcrypt.hash("SprintPark@123", 10);

async function main() {
  await prisma.submission.deleteMany();
  await prisma.offer.deleteMany();
  await prisma.interview.deleteMany();
  await prisma.pipelineItem.deleteMany();
  await prisma.candidate.deleteMany();
  await prisma.job.deleteMany();
  await prisma.skill.deleteMany();
  await prisma.vendor.deleteMany();
  await prisma.client.deleteMany();
  await prisma.user.deleteMany();

  const users = await Promise.all(
    [
      ["Aarav Menon", "superadmin@sprintpark.com", Role.SUPER_ADMIN, "Platform"],
      ["Priya Shah", "hradmin@sprintpark.com", Role.HR_ADMIN, "People"],
      ["Rohan Iyer", "manager@sprintpark.com", Role.RECRUITMENT_MANAGER, "Recruitment"],
      ["Meera Kapoor", "recruiter@sprintpark.com", Role.RECRUITER, "Recruitment"],
      ["Nikhil Rao", "hiring@sprintpark.com", Role.HIRING_MANAGER, "Delivery"],
      ["Sara Thomas", "panel@sprintpark.com", Role.INTERVIEW_PANEL, "Engineering"],
      ["Dev Patel", "finance@sprintpark.com", Role.FINANCE, "Finance"],
      ["Lina Brooks", "client@acme.com", Role.CLIENT_USER, "Client"],
      ["Kavya Nair", "candidate@example.com", Role.CANDIDATE, "Candidate"]
    ].map(([name, email, role, department]) =>
      prisma.user.create({ data: { name, email, role: role as Role, department, passwordHash } })
    )
  );

  const recruiter = users.find((u) => u.role === Role.RECRUITER)!;
  const panel = users.find((u) => u.role === Role.INTERVIEW_PANEL)!;

  const [acme, nova, zenith] = await Promise.all([
    prisma.client.create({ data: { name: "Acme Cloud Systems", industry: "SaaS", owner: "Lina Brooks", status: "Active" } }),
    prisma.client.create({ data: { name: "Nova HealthWorks", industry: "Healthcare", owner: "Miles Grant", status: "Active" } }),
    prisma.client.create({ data: { name: "Zenith Retail Labs", industry: "Retail", owner: "Aisha Khan", status: "Active" } })
  ]);

  await Promise.all([
    prisma.vendor.create({ data: { name: "TalentBridge Partners", category: "Staffing", contact: "ops@talentbridge.example", status: "Preferred" } }),
    prisma.vendor.create({ data: { name: "SkillForge Consulting", category: "Consulting", contact: "hello@skillforge.example", status: "Active" } }),
    prisma.vendor.create({ data: { name: "NorthStar Bench", category: "Vendor", contact: "desk@northstar.example", status: "Active" } })
  ]);

  await Promise.all(
    [
      ["React", "Frontend", 92],
      ["Next.js", "Frontend", 88],
      ["Node.js", "Backend", 86],
      [".NET Core", "Backend", 82],
      ["PostgreSQL", "Database", 84],
      ["Azure", "Cloud", 79],
      ["AWS", "Cloud", 76],
      ["Talent Acquisition", "Recruiting", 91],
      ["Workday", "HR Tech", 67],
      ["Greenhouse", "ATS", 71]
    ].map(([name, category, demand]) => prisma.skill.create({ data: { name: String(name), category: String(category), demand: Number(demand) } }))
  );

  const jobs = await Promise.all([
    prisma.job.create({
      data: {
        title: "Senior Full Stack Engineer",
        type: "CLIENT",
        status: "OPEN",
        description: "Own high-impact product delivery for Acme Cloud Systems using React, Node.js, and PostgreSQL.",
        skills: ["React", "Node.js", "PostgreSQL", "AWS"],
        experienceMin: 6,
        experienceMax: 10,
        salaryMin: 3200000,
        salaryMax: 4600000,
        location: "Bengaluru / Hybrid",
        priority: "CRITICAL",
        openings: 4,
        agingDays: 18,
        clientId: acme.id,
        recruiterId: recruiter.id
      }
    }),
    prisma.job.create({
      data: {
        title: "Healthcare Implementation Consultant",
        type: "CLIENT",
        status: "PENDING_APPROVAL",
        description: "Lead HRMS and clinical workflow implementations for Nova HealthWorks.",
        skills: ["Workday", "Talent Acquisition", "Stakeholder Management"],
        experienceMin: 5,
        experienceMax: 9,
        salaryMin: 2400000,
        salaryMax: 3600000,
        location: "Pune / Remote",
        priority: "HIGH",
        openings: 2,
        agingDays: 34,
        clientId: nova.id,
        recruiterId: recruiter.id
      }
    }),
    prisma.job.create({
      data: {
        title: "Internal HR Operations Lead",
        type: "INTERNAL",
        status: "OPEN",
        description: "Build recruitment operations, onboarding governance, and hiring analytics for SprintPark OneOps.",
        skills: ["Talent Acquisition", "Analytics", "Process Design"],
        experienceMin: 7,
        experienceMax: 12,
        salaryMin: 2800000,
        salaryMax: 4200000,
        location: "Hyderabad",
        priority: "MEDIUM",
        openings: 1,
        agingDays: 42,
        recruiterId: recruiter.id
      }
    })
  ]);

  const candidates = await Promise.all([
    prisma.candidate.create({
      data: {
        name: "Ananya Rao",
        email: "ananya.rao@example.com",
        phone: "+91 98765 43210",
        skills: ["React", "Node.js", "PostgreSQL", "AWS"],
        experienceYears: 7,
        workAuthorization: "India Citizen",
        expectedRate: 4200000,
        availability: "15 days",
        source: "LinkedIn",
        status: "SHORTLISTED",
        recruiterId: recruiter.id
      }
    }),
    prisma.candidate.create({
      data: {
        name: "Vikram Singh",
        email: "vikram.singh@example.com",
        phone: "+91 99887 76655",
        skills: [".NET Core", "Azure", "PostgreSQL"],
        experienceYears: 8,
        workAuthorization: "H1B Transfer",
        expectedRate: 78,
        availability: "Immediate",
        source: "Vendor",
        status: "SUBMITTED_TO_CLIENT",
        recruiterId: recruiter.id
      }
    }),
    prisma.candidate.create({
      data: {
        name: "Fatima Khan",
        email: "fatima.khan@example.com",
        phone: "+91 91234 56780",
        skills: ["Workday", "Talent Acquisition", "Greenhouse"],
        experienceYears: 6,
        workAuthorization: "India Citizen",
        expectedRate: 3100000,
        availability: "30 days",
        source: "Referral",
        status: "INTERVIEW_SCHEDULED",
        recruiterId: recruiter.id
      }
    }),
    prisma.candidate.create({
      data: {
        name: "Daniel Mathews",
        email: "daniel.mathews@example.com",
        phone: "+1 415 555 0132",
        skills: ["React", "Next.js", "Node.js"],
        experienceYears: 5,
        workAuthorization: "US Citizen",
        expectedRate: 95,
        availability: "2 weeks",
        source: "Career Site",
        status: "OFFERED",
        recruiterId: recruiter.id
      }
    })
  ]);

  await Promise.all([
    prisma.pipelineItem.create({ data: { candidateId: candidates[0].id, jobId: jobs[0].id, stage: "Shortlisted", matchScore: 94, notes: "Strong client calibration fit." } }),
    prisma.pipelineItem.create({ data: { candidateId: candidates[1].id, jobId: jobs[0].id, stage: "Submitted to Client", matchScore: 72, notes: "Needs React validation." } }),
    prisma.pipelineItem.create({ data: { candidateId: candidates[2].id, jobId: jobs[1].id, stage: "Interview Scheduled", matchScore: 88, notes: "Workday implementation experience." } }),
    prisma.pipelineItem.create({ data: { candidateId: candidates[3].id, jobId: jobs[0].id, stage: "Offered", matchScore: 81, notes: "Rate approved by finance." } })
  ]);

  await prisma.interview.create({
    data: {
      candidateId: candidates[2].id,
      jobId: jobs[1].id,
      panelId: panel.id,
      scheduledAt: new Date(Date.now() + 1000 * 60 * 60 * 28),
      mode: "Teams",
      status: "SCHEDULED",
      technicalScore: 0,
      communicationScore: 0,
      clientFeedback: "Awaiting first round",
      recommendation: "Pending"
    }
  });

  await prisma.offer.create({
    data: {
      candidateId: candidates[3].id,
      jobId: jobs[0].id,
      type: "Contract",
      amount: 95,
      joiningDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 21),
      status: "RELEASED",
      acceptanceUrl: "https://accept.sprintpark.example/offers/demo"
    }
  });

  await prisma.submission.create({
    data: {
      candidateId: candidates[1].id,
      jobId: jobs[0].id,
      clientId: acme.id,
      status: "Client Review",
      feedback: "Profile received; client requested frontend portfolio.",
      rate: 78,
      agingDays: 5
    }
  });
}

main()
  .then(async () => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
