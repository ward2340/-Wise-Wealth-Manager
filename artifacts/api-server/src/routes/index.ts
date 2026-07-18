import { Router, type IRouter } from "express";
import { requireAuth } from "../middlewares/requireAuth";
import healthRouter from "./health";
import authRouter from "./auth";
import dashboardRouter from "./dashboard";
import transactionsRouter from "./transactions";
import goalsRouter from "./goals";
import budgetRouter from "./budget";
import challengesRouter from "./challenges";
import investmentsRouter from "./investments";
import aiRouter from "./ai";
import analyticsRouter from "./analytics";

const router: IRouter = Router();

// ── Public routes (no session required) ─────────────────────────────────────
router.use(healthRouter);   // GET /api/healthz
router.use(authRouter);     // POST /api/auth/login, POST /api/auth/logout, GET /api/auth/me

// ── Protected routes — session required ─────────────────────────────────────
router.use(requireAuth);
router.use(dashboardRouter);
router.use(transactionsRouter);
router.use(goalsRouter);
router.use(budgetRouter);
router.use(challengesRouter);
router.use(investmentsRouter);
router.use(aiRouter);
router.use(analyticsRouter);

export default router;
