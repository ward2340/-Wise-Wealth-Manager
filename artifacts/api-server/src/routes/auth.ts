import { Router } from "express";
import { createHash, timingSafeEqual } from "crypto";

const router = Router();

/**
 * POST /api/auth/login
 * Body: { password: string }
 *
 * Compares the submitted password against ADMIN_PASSWORD using a
 * timing-safe SHA-256 digest comparison so response time does not
 * leak information about partial matches.
 */
router.post("/auth/login", (req, res) => {
  const { password } = req.body ?? {};
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!adminPassword) {
    req.log.error("ADMIN_PASSWORD environment variable is not set");
    res.status(503).json({ error: "Auth not configured" });
    return;
  }

  if (typeof password !== "string" || password.length === 0) {
    res.status(400).json({ error: "Password is required" });
    return;
  }

  // Hash both sides so timingSafeEqual receives equal-length buffers
  const submitted = createHash("sha256").update(password).digest();
  const expected = createHash("sha256").update(adminPassword).digest();

  if (!timingSafeEqual(submitted, expected)) {
    res.status(401).json({ error: "Invalid password" });
    return;
  }

  req.session.authenticated = true;
  req.session.save((err) => {
    if (err) {
      req.log.error({ err }, "Session save failed");
      res.status(500).json({ error: "Internal server error" });
      return;
    }
    res.json({ ok: true });
  });
});

/**
 * POST /api/auth/logout
 * Destroys the session and clears the session cookie.
 */
router.post("/auth/logout", (req, res) => {
  req.session.destroy((err) => {
    if (err) req.log.warn({ err }, "Session destroy error");
    res.clearCookie("connect.sid");
    res.json({ ok: true });
  });
});

/**
 * GET /api/auth/me
 * Returns the current authentication status — does NOT require auth
 * so the frontend can poll it to decide whether to show the login gate.
 */
router.get("/auth/me", (req, res) => {
  res.json({ authenticated: req.session?.authenticated === true });
});

export default router;
