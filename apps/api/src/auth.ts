import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import type { NextFunction, Request, Response } from "express";
import type { Permission, Role } from "./types.js";
import { can } from "./rbac.js";

const jwtSecret = process.env.JWT_SECRET ?? "dev-secret";

export async function verifyPassword(password: string, hash: string) {
  return bcrypt.compare(password, hash);
}

export function signToken(user: { id: string; email: string; role: Role; name: string }) {
  return jwt.sign(user, jwtSecret, { expiresIn: "8h" });
}

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const token = req.headers.authorization?.replace("Bearer ", "");
  if (!token) return res.status(401).json({ error: "Missing bearer token" });

  try {
    req.user = jwt.verify(token, jwtSecret) as Express.User;
    return next();
  } catch {
    return res.status(401).json({ error: "Invalid or expired token" });
  }
}

export function requirePermission(permission: Permission) {
  return (req: Request, res: Response, next: NextFunction) => {
    const role = req.user?.role as Role | undefined;
    if (!role || !can(role, permission)) {
      return res.status(403).json({ error: "Permission denied", permission });
    }
    return next();
  };
}

declare global {
  namespace Express {
    interface User {
      id: string;
      email: string;
      role: Role;
      name: string;
    }
    interface Request {
      user?: User;
    }
  }
}
