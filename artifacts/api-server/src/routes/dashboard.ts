import { Router } from "express";
import { db } from "@workspace/db";
import { transactionsTable, goalsTable, challengesTable } from "@workspace/db";
import { sql, gte, and, eq } from "drizzle-orm";

const router = Router();

router.get("/dashboard/summary", async (req, res) => {
  try {
    const now = new Date();
    const firstOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).toISOString().slice(0, 10);

    const [incomeResult] = await db
      .select({ total: sql<string>`coalesce(sum(${transactionsTable.amount}), 0)` })
      .from(transactionsTable)
      .where(and(eq(transactionsTable.type, "income"), gte(transactionsTable.date, firstOfMonth)));

    const [expenseResult] = await db
      .select({ total: sql<string>`coalesce(sum(${transactionsTable.amount}), 0)` })
      .from(transactionsTable)
      .where(and(eq(transactionsTable.type, "expense"), gte(transactionsTable.date, firstOfMonth)));

    const [balanceResult] = await db
      .select({
        income: sql<string>`coalesce(sum(case when ${transactionsTable.type} = 'income' then ${transactionsTable.amount}::numeric else 0 end), 0)`,
        expense: sql<string>`coalesce(sum(case when ${transactionsTable.type} = 'expense' then ${transactionsTable.amount}::numeric else 0 end), 0)`,
      })
      .from(transactionsTable);

    const monthlyIncome = parseFloat(incomeResult?.total ?? "0");
    const monthlyExpenses = parseFloat(expenseResult?.total ?? "0");
    const totalBalance = parseFloat(balanceResult?.income ?? "0") - parseFloat(balanceResult?.expense ?? "0");
    const savingsRate = monthlyIncome > 0 ? ((monthlyIncome - monthlyExpenses) / monthlyIncome) * 100 : 0;

    const goals = await db.select().from(goalsTable);
    const activeGoals = goals.filter((g) => g.status === "active");

    const challenges = await db.select().from(challengesTable);
    const completedChallenges = challenges.filter((c) => c.status === "completed");
    const points = completedChallenges.reduce((sum, c) => sum + c.points, 0);
    const level = Math.floor(points / 500) + 1;

    res.json({
      totalBalance,
      monthlyIncome,
      monthlyExpenses,
      savingsRate: Math.max(0, savingsRate),
      points,
      level,
      goalsCount: goals.length,
      activeGoalsCount: activeGoals.length,
      streak: 7,
    });
  } catch (err) {
    req.log.error({ err }, "Error fetching dashboard summary");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/dashboard/recent-activity", async (req, res) => {
  try {
    const recentTx = await db
      .select()
      .from(transactionsTable)
      .orderBy(sql`${transactionsTable.createdAt} desc`)
      .limit(10);

    const recentGoals = await db
      .select()
      .from(goalsTable)
      .orderBy(sql`${goalsTable.createdAt} desc`)
      .limit(3);

    const activities = [
      ...recentTx.map((t) => ({
        id: t.id,
        type: "transaction" as const,
        description: t.description,
        amount: parseFloat(t.amount),
        date: t.date,
        icon: t.type === "income" ? "TrendingUp" : "ShoppingCart",
      })),
      ...recentGoals.map((g) => ({
        id: g.id + 10000,
        type: "goal" as const,
        description: `هدف: ${g.title}`,
        amount: null,
        date: g.createdAt.toISOString().slice(0, 10),
        icon: "Target",
      })),
    ]
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 8);

    res.json(activities);
  } catch (err) {
    req.log.error({ err }, "Error fetching recent activity");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
