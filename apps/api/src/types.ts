export type Role =
  | "SUPER_ADMIN"
  | "HR_ADMIN"
  | "RECRUITMENT_MANAGER"
  | "RECRUITER"
  | "HIRING_MANAGER"
  | "INTERVIEW_PANEL"
  | "FINANCE"
  | "CLIENT_USER"
  | "CANDIDATE";

export type Permission =
  | "platform:admin"
  | "jobs:read"
  | "jobs:write"
  | "jobs:approve"
  | "candidates:read"
  | "candidates:write"
  | "pipeline:write"
  | "interviews:read"
  | "interviews:write"
  | "offers:read"
  | "offers:write"
  | "offers:approve"
  | "client:portal"
  | "finance:read"
  | "settings:write";
