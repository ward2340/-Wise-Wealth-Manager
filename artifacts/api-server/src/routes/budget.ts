import { Router } from "express";
import { db } from "@workspace/db";
import { budgetsTable, transactionsTable } from "@workspace/db";
import { CreateBudgetBody, UpdateBudgetBody } from "@workspace/api-zod";
import { eq, and, gte, sql } from "drizzle-orm";

const router = Router();

router.get("/budget", async (req, res) => {
  try {
    const budgets = await db.select().from(budgetsTable).orderBy(sql`${budgetsTable.createdAt} asc`);

    const now = new Date();
    const firstOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).toISOString().slice(0, 10);

    const spending = await db
      .select({
        category: transactionsTable.category,
        total: sql<string>`coalesce(sum(${transactionsTable.amount}), 0)`,
      })
      .from(transactionsTable)
      .where(and(eq(transactionsTable.type, "expense"), gte(transactionsTable.date, firstOfMonth)))
      .groupBy(transactionsTable.category);

    const spendingMap = Object.fromEntries(spending.map((s) => [s.category, parseFloat(s.total ?? "0")]));

    res.json(
      budgets.map((b) => ({
        id: b.id,
        category: b.category,
        limit: parseFloat(b.limit),
        spent: spendingMap[b.category] ?? 0,
        period: b.period,
        color: b.color,
        icon: b.icon ?? null,
        createdAt: b.createdAt.toISOString(),
      })),
    );
  } catch (err) {
    req.log.error({ err }, "Error listing budgets");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/budget", async (req, res) => {
  try {
    const parsed = CreateBudgetBody.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: "Invalid input", details: parsed.error.issues });

    const [row] = await db
      .insert(budgetsTable)
      .values({
        category: parsed.data.category,
        limit: String(parsed.data.limit),
        period: parsed.data.period as "monthly" | "weekly" | "yearly",
        color: parsed.data.color,
        icon: parsed.data.icon ?? null,
      })
      .returning();

    res.status(201).json({ ...row, limit: parseFloat(row.limit), spent: 0, createdAt: row.createdAt.toISOString() });
  } catch (err) {
    req.log.error({ err }, "Error creating budget");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.patch("/budget/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const parsed = UpdateBudgetBody.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: "Invalid input" });

    const updates: Record<string, unknown> = {};
    if (parsed.data.category !== undefined) updates.category = parsed.data.category;
    if (parsed.data.limit !== undefined) updates.limit = String(parsed.data.limit);
    if (parsed.data.period !== undefined) updates.period = parsed.data.period;
    if (parsed.data.color !== undefined) updates.color = parsed.data.color;
    if (parsed.data.icon !== undefined) updates.icon = parsed.data.icon;

    const [row] = await db.update(budgetsTable).set(updates).where(eq(budgetsTable.id, id)).returning();
    if (!row) return res.status(404).json({ error: "Not found" });
    res.json({ ...row, limit: parseFloat(row.limit), spent: 0, createdAt: row.createdAt.toISOString() });
  } catch (err) {
    req.log.error({ err }, "Error updating budget");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.delete("/budget/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    await db.delete(budgetsTable).where(eq(budgetsTable.id, id));
    res.status(204).send();
  } catch (err) {
    req.log.error({ err }, "Error deleting budget");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
