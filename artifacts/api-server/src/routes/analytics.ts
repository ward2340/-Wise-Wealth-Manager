import { Router } from "express";
import { db } from "@workspace/db";
import { transactionsTable } from "@workspace/db";
import { sql, eq } from "drizzle-orm";

const router = Router();

router.get("/analytics/savings-rate", async (req, res) => {
  try {
    const results = await db
      .select({
        month: sql<string>`to_char(${transactionsTable.date}::date, 'YYYY-MM')`,
        income: sql<string>`coalesce(sum(case when ${transactionsTable.type} = 'income' then ${transactionsTable.amount}::numeric else 0 end), 0)`,
        expenses: sql<string>`coalesce(sum(case when ${transactionsTable.type} = 'expense' then ${transactionsTable.amount}::numeric else 0 end), 0)`,
      })
      .from(transactionsTable)
      .groupBy(sql`to_char(${transactionsTable.date}::date, 'YYYY-MM')`)
      .orderBy(sql`to_char(${transactionsTable.date}::date, 'YYYY-MM')`)
      .limit(12);

    const monthlyData = results.map((r) => {
      const income = parseFloat(r.income ?? "0");
      const expenses = parseFloat(r.expenses ?? "0");
      const saved = income - expenses;
      const rate = income > 0 ? (saved / income) * 100 : 0;
      return { month: r.month, rate: Math.max(0, rate), saved: Math.max(0, saved) };
    });

    const currentRate = monthlyData.length > 0 ? monthlyData[monthlyData.length - 1].rate : 0;
    const averageRate = monthlyData.length > 0 ? monthlyData.reduce((s, m) => s + m.rate, 0) / monthlyData.length : 0;

    res.json({ currentRate, averageRate, monthlyData });
  } catch (err) {
    req.log.error({ err }, "Error fetching savings rate");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/analytics/net-worth", async (req, res) => {
  try {
    const results = await db
      .select({
        month: sql<string>`to_char(${transactionsTable.date}::date, 'YYYY-MM')`,
        net: sql<string>`coalesce(sum(case when ${transactionsTable.type} = 'income' then ${transactionsTable.amount}::numeric else -${transactionsTable.amount}::numeric end), 0)`,
      })
      .from(transactionsTable)
      .groupBy(sql`to_char(${transactionsTable.date}::date, 'YYYY-MM')`)
      .orderBy(sql`to_char(${transactionsTable.date}::date, 'YYYY-MM')`)
      .limit(12);

    let running = 0;
    const monthlyData = results.map((r) => {
      running += parseFloat(r.net ?? "0");
      return { month: r.month, value: Math.round(running * 100) / 100 };
    });

    const current = monthlyData.length > 0 ? monthlyData[monthlyData.length - 1].value : 0;
    const prev = monthlyData.length > 1 ? monthlyData[monthlyData.length - 2].value : 0;
    const growth = prev !== 0 ? ((current - prev) / Math.abs(prev)) * 100 : 0;

    res.json({ current, growth, monthlyData });
  } catch (err) {
    req.log.error({ err }, "Error fetching net worth");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
