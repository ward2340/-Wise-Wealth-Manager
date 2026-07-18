import { Router, type IRouter } from "express";
import healthRouter from "./health";
import dashboardRouter from "./dashboard";
import transactionsRouter from "./transactions";
import goalsRouter from "./goals";
import budgetRouter from "./budget";
import challengesRouter from "./challenges";
import investmentsRouter from "./investments";
import aiRouter from "./ai";
import analyticsRouter from "./analytics";

const router: IRouter = Router();

router.use(healthRouter);
router.use(dashboardRouter);
router.use(transactionsRouter);
router.use(goalsRouter);
router.use(budgetRouter);
router.use(challengesRouter);
router.use(investmentsRouter);
router.use(aiRouter);
router.use(analyticsRouter);

export default router;
