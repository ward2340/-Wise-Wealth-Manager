import express, { type Express } from "express";
import cors from "cors";
import pinoHttp from "pino-http";
import session from "express-session";
import { generalLimiter, aiChatLimiter } from "./lib/rate-limiters";
import router from "./routes";
import { logger } from "./lib/logger";

const app: Express = express();

// ---------------------------------------------------------------------------
// Trust the reverse proxy (Replit / cloud load balancer) so that
// express-rate-limit reads the real client IP from X-Forwarded-For
// rather than collapsing all traffic to a single proxy IP.
// ---------------------------------------------------------------------------
app.set("trust proxy", 1);

// ---------------------------------------------------------------------------
// CORS — restrict to known frontend origin(s)
// ---------------------------------------------------------------------------
const allowedOrigins: string[] = (() => {
  // Explicit allow-list takes priority (comma-separated in env var)
  if (process.env.ALLOWED_ORIGINS) {
    return process.env.ALLOWED_ORIGINS.split(",").map((o) => o.trim());
  }
  // Fall back to the Replit dev/preview domain(s) in development
  if (process.env.REPLIT_DOMAINS) {
    return process.env.REPLIT_DOMAINS.split(",").map(
      (d) => `https://${d.trim()}`,
    );
  }
  return [];
})();

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow server-to-server requests (no Origin header) and same-origin
      if (!origin) return callback(null, true);
      if (allowedOrigins.includes(origin)) return callback(null, true);
      callback(new Error(`CORS: origin '${origin}' is not allowed`));
    },
    credentials: true,
  }),
);

// ---------------------------------------------------------------------------
// Logging & body parsing
// ---------------------------------------------------------------------------
app.use(
  pinoHttp({
    logger,
    serializers: {
      req(req) {
        return {
          id: req.id,
          method: req.method,
          url: req.url?.split("?")[0],
        };
      },
      res(res) {
        return {
          statusCode: res.statusCode,
        };
      },
    },
  }),
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ---------------------------------------------------------------------------
// Rate limiting
// General limiter covers all /api routes.
// Stricter per-endpoint limiters (write, AI chat) are applied directly on
// the individual mutation route handlers — see routes/transactions.ts and
// routes/ai.ts — so GET/read paths are not affected.
// ---------------------------------------------------------------------------
// ---------------------------------------------------------------------------
// Session — httpOnly cookie, backed by the SESSION_SECRET env var.
// Unauthenticated requests to protected /api routes are rejected by
// the requireAuth middleware mounted in routes/index.ts.
// ---------------------------------------------------------------------------
app.use(
  session({
    secret: process.env.SESSION_SECRET ?? "fallback-change-me",
    resave: false,
    saveUninitialized: false,
    name: "wai.sid",
    cookie: {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    },
  }),
);

app.use("/api", generalLimiter);
app.use("/api/ai/chat", aiChatLimiter);

app.use("/api", router);

export default app;
