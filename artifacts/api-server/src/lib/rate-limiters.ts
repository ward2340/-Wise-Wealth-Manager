import rateLimit from "express-rate-limit";

const rateLimitMessage = { error: "Too many requests, please try again later." };

/** General limit: 200 req / 15 min per IP — applied globally to all /api routes */
export const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  standardHeaders: true,
  legacyHeaders: false,
  message: rateLimitMessage,
});

/** Mutation limit: 30 req / 15 min per IP — applied only to write endpoints (POST/PATCH/DELETE) */
export const writeLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: rateLimitMessage,
});

/** AI chat limit: 20 req / 15 min per IP — guards against compute exhaustion */
export const aiChatLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: rateLimitMessage,
});
