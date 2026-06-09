import type { Permission, Role } from "./types.js";

export const rolePermissions: Record<Role, Permission[]> = {
  SUPER_ADMIN: [
    "platform:admin",
    "jobs:read",
    "jobs:write",
    "jobs:approve",
    "candidates:read",
    "candidates:write",
    "pipeline:write",
    "interviews:read",
    "interviews:write",
    "offers:read",
    "offers:write",
    "offers:approve",
    "client:portal",
    "finance:read",
    "settings:write"
  ],
  HR_ADMIN: ["jobs:read", "jobs:write", "jobs:approve", "candidates:read", "candidates:write", "offers:read", "offers:write", "settings:write"],
  RECRUITMENT_MANAGER: ["jobs:read", "jobs:write", "jobs:approve", "candidates:read", "candidates:write", "pipeline:write", "interviews:read", "offers:read"],
  RECRUITER: ["jobs:read", "candidates:read", "candidates:write", "pipeline:write", "interviews:read", "interviews:write"],
  HIRING_MANAGER: ["jobs:read", "jobs:approve", "candidates:read", "interviews:read", "interviews:write", "offers:read"],
  INTERVIEW_PANEL: ["candidates:read", "interviews:read", "interviews:write"],
  FINANCE: ["offers:read", "offers:approve", "finance:read"],
  CLIENT_USER: ["client:portal", "candidates:read", "interviews:read"],
  CANDIDATE: ["candidates:read", "interviews:read", "offers:read"]
};

export function can(role: Role, permission: Permission) {
  return rolePermissions[role]?.includes(permission) ?? false;
}
