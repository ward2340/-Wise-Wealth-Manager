import type { Request, Response, NextFunction } from "express";

/**
 * Middleware that rejects unauthenticated requests with 401.
 * Mount this on every /api sub-router that handles user data.
 */
export function requireAuth(req: Request, res: Response, next: NextFunction): void {
  if (req.session?.authenticated === true) {
    next();
    return;
  }
  res.status(401).json({ error: "Unauthorized" });
}
