import { Router } from "express";
import { db } from "@workspace/db";
import { transactionsTable } from "@workspace/db";
import {
  CreateTransactionBody,
  UpdateTransactionBody,
  ListTransactionsQueryParams,
} from "@workspace/api-zod";
import { eq, desc, sql, and } from "drizzle-orm";
import { writeLimiter } from "../lib/rate-limiters";

const router = Router();

router.get("/transactions", async (req, res) => {
  try {
    const parsed = ListTransactionsQueryParams.safeParse(req.query);
    const params = parsed.success ? parsed.data : {};

    let query = db.select().from(transactionsTable).orderBy(desc(transactionsTable.createdAt)).$dynamic();

    const conditions = [];
    if (params.category) conditions.push(eq(transactionsTable.category, params.category));
    if (params.type) conditions.push(eq(transactionsTable.type, params.type as "income" | "expense"));
    if (conditions.length > 0) query = query.where(and(...conditions));
    if (params.limit) query = query.limit(params.limit);

    const rows = await query;
    res.json(rows.map(formatTx));
  } catch (err) {
    req.log.error({ err }, "Error listing transactions");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/transactions", writeLimiter, async (req, res) => {
  try {
    const parsed = CreateTransactionBody.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: "Invalid input", details: parsed.error.issues });

    const [row] = await db
      .insert(transactionsTable)
      .values({
        description: parsed.data.description,
        amount: String(parsed.data.amount),
        type: parsed.data.type as "income" | "expense",
        category: parsed.data.category,
        date: parsed.data.date,
        notes: parsed.data.notes ?? null,
      })
      .returning();

    res.status(201).json(formatTx(row));
  } catch (err) {
    req.log.error({ err }, "Error creating transaction");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/transactions/stats/by-category", async (req, res) => {
  try {
    const results = await db
      .select({
        category: transactionsTable.category,
        total: sql<string>`sum(${transactionsTable.amount})`,
        count: sql<string>`count(*)`,
      })
      .from(transactionsTable)
      .where(eq(transactionsTable.type, "expense"))
      .groupBy(transactionsTable.category);

    const grandTotal = results.reduce((sum, r) => sum + parseFloat(r.total ?? "0"), 0);

    res.json(
      results.map((r) => ({
        category: r.category,
        total: parseFloat(r.total ?? "0"),
        percentage: grandTotal > 0 ? (parseFloat(r.total ?? "0") / grandTotal) * 100 : 0,
        count: parseInt(r.count ?? "0"),
      })),
    );
  } catch (err) {
    req.log.error({ err }, "Error fetching category stats");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/transactions/stats/monthly-trend", async (req, res) => {
  try {
    const results = await db
      .select({
        month: sql<string>`to_char(${transactionsTable.date}::date, 'YYYY-MM')`,
        income: sql<string>`coalesce(sum(case when ${transactionsTable.type} = 'income' then ${transactionsTable.amount}::numeric else 0 end), 0)`,
        expenses: sql<string>`coalesce(sum(case when ${transactionsTable.type} = 'expense' then ${transactionsTable.amount}::numeric else 0 end), 0)`,
      })
      .from(transactionsTable)
      .groupBy(sql`to_char(${transactionsTable.date}::date, 'YYYY-MM')`)
      .orderBy(sql`to_char(${transactionsTable.date}::date, 'YYYY-MM')`);

    res.json(
      results.map((r) => ({
        month: r.month,
        income: parseFloat(r.income ?? "0"),
        expenses: parseFloat(r.expenses ?? "0"),
        savings: parseFloat(r.income ?? "0") - parseFloat(r.expenses ?? "0"),
      })),
    );
  } catch (err) {
    req.log.error({ err }, "Error fetching monthly trend");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/transactions/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const [row] = await db.select().from(transactionsTable).where(eq(transactionsTable.id, id));
    if (!row) return res.status(404).json({ error: "Not found" });
    res.json(formatTx(row));
  } catch (err) {
    req.log.error({ err }, "Error fetching transaction");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.patch("/transactions/:id", writeLimiter, async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const parsed = UpdateTransactionBody.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: "Invalid input" });

    const updates: Record<string, unknown> = {};
    if (parsed.data.description !== undefined) updates.description = parsed.data.description;
    if (parsed.data.amount !== undefined) updates.amount = String(parsed.data.amount);
    if (parsed.data.type !== undefined) updates.type = parsed.data.type;
    if (parsed.data.category !== undefined) updates.category = parsed.data.category;
    if (parsed.data.date !== undefined) updates.date = parsed.data.date;
    if (parsed.data.notes !== undefined) updates.notes = parsed.data.notes;

    const [row] = await db.update(transactionsTable).set(updates).where(eq(transactionsTable.id, id)).returning();
    if (!row) return res.status(404).json({ error: "Not found" });
    res.json(formatTx(row));
  } catch (err) {
    req.log.error({ err }, "Error updating transaction");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.delete("/transactions/:id", writeLimiter, async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    await db.delete(transactionsTable).where(eq(transactionsTable.id, id));
    res.status(204).send();
  } catch (err) {
    req.log.error({ err }, "Error deleting transaction");
    res.status(500).json({ error: "Internal server error" });
  }
});

function formatTx(t: typeof transactionsTable.$inferSelect) {
  return {
    id: t.id,
    description: t.description,
    amount: parseFloat(t.amount),
    type: t.type,
    category: t.category,
    date: t.date,
    notes: t.notes ?? null,
    createdAt: t.createdAt.toISOString(),
  };
}

export default router;
