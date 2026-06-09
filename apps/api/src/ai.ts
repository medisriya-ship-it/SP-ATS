export function parseResume(fileName: string, text = "") {
  const skills = ["React", "Node.js", "PostgreSQL", "Azure", "Talent Acquisition"].filter((skill) =>
    `${fileName} ${text}`.toLowerCase().includes(skill.toLowerCase().split(".")[0])
  );

  return {
    candidateName: fileName.replace(/\.[^.]+$/, "").replace(/[-_]/g, " "),
    skills: skills.length ? skills : ["JavaScript", "Recruiting", "Stakeholder Management"],
    experienceYears: Math.max(2, Math.min(12, Math.round((text.length || fileName.length) / 18))),
    summary: "AI placeholder parsed resume highlights relevant experience, current role signals, core skills, and availability indicators."
  };
}

export function generateJobDescription(input: { title: string; skills: string[]; experienceMin: number; location: string }) {
  return {
    title: input.title,
    description: `${input.title} for SprintPark/client delivery. Own discovery, delivery quality, stakeholder updates, and measurable outcomes across ${input.location}.`,
    responsibilities: [
      "Translate business needs into role outcomes and delivery milestones.",
      "Partner with hiring teams, clients, and recruiters to calibrate profiles.",
      "Maintain quality, documentation, and communication throughout the engagement."
    ],
    requirements: [`${input.experienceMin}+ years of relevant experience`, `Hands-on depth in ${input.skills.join(", ")}`, "Strong communication and ownership mindset"]
  };
}

export function matchCandidate(candidate: { skills: string[]; experienceYears: number }, job: { skills: string[]; experienceMin: number }) {
  const matched = job.skills.filter((skill) => candidate.skills.map((s) => s.toLowerCase()).includes(skill.toLowerCase()));
  const missing = job.skills.filter((skill) => !matched.includes(skill));
  const skillScore = job.skills.length ? matched.length / job.skills.length : 0.5;
  const expScore = Math.min(1, candidate.experienceYears / Math.max(job.experienceMin, 1));
  const percentage = Math.round((skillScore * 0.72 + expScore * 0.28) * 100);

  return {
    percentage,
    matchedSkills: matched,
    missingSkills: missing,
    ranking: percentage >= 85 ? "A" : percentage >= 70 ? "B" : "C",
    fitSummary: percentage >= 80 ? "Strong fit with direct skill overlap and suitable experience." : "Moderate fit; review missing skills and client criticality before submission."
  };
}

export function generateEmail(input: { recipientName: string; context: string; tone?: string }) {
  return {
    subject: `SprintPark Recruit update for ${input.recipientName}`,
    body: `Hi ${input.recipientName},\n\n${input.context}\n\nRegards,\nSprintPark Recruit`,
    tone: input.tone ?? "professional"
  };
}
