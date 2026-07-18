import { Router } from "express";
import { db } from "@workspace/db";
import { goalsTable } from "@workspace/db";
import { CreateGoalBody, UpdateGoalBody, ContributeToGoalBody } from "@workspace/api-zod";
import { eq, sql } from "drizzle-orm";

const router = Router();

const formatGoal = (g: typeof goalsTable.$inferSelect) => ({
  id: g.id,
  title: g.title,
  description: g.description ?? null,
  targetAmount: parseFloat(g.targetAmount),
  currentAmount: parseFloat(g.currentAmount),
  category: g.category,
  deadline: g.deadline ?? null,
  status: g.status,
  icon: g.icon ?? null,
  createdAt: g.createdAt.toISOString(),
});

router.get("/goals", async (req, res) => {
  try {
    const rows = await db.select().from(goalsTable).orderBy(sql`${goalsTable.createdAt} desc`);
    res.json(rows.map(formatGoal));
  } catch (err) {
    req.log.error({ err }, "Error listing goals");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/goals", async (req, res) => {
  try {
    const parsed = CreateGoalBody.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: "Invalid input", details: parsed.error.issues });

    const [row] = await db
      .insert(goalsTable)
      .values({
        title: parsed.data.title,
        description: parsed.data.description ?? null,
        targetAmount: String(parsed.data.targetAmount),
        currentAmount: String(parsed.data.currentAmount ?? 0),
        category: parsed.data.category as "emergency" | "travel" | "education" | "home" | "retirement" | "other",
        deadline: parsed.data.deadline ?? null,
        icon: parsed.data.icon ?? null,
      })
      .returning();

    res.status(201).json(formatGoal(row));
  } catch (err) {
    req.log.error({ err }, "Error creating goal");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.patch("/goals/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const parsed = UpdateGoalBody.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: "Invalid input" });

    const updates: Record<string, unknown> = {};
    if (parsed.data.title !== undefined) updates.title = parsed.data.title;
    if (parsed.data.description !== undefined) updates.description = parsed.data.description;
    if (parsed.data.targetAmount !== undefined) updates.targetAmount = String(parsed.data.targetAmount);
    if (parsed.data.category !== undefined) updates.category = parsed.data.category;
    if (parsed.data.deadline !== undefined) updates.deadline = parsed.data.deadline;
    if (parsed.data.status !== undefined) updates.status = parsed.data.status;
    if (parsed.data.icon !== undefined) updates.icon = parsed.data.icon;

    const [row] = await db.update(goalsTable).set(updates).where(eq(goalsTable.id, id)).returning();
    if (!row) return res.status(404).json({ error: "Not found" });
    res.json(formatGoal(row));
  } catch (err) {
    req.log.error({ err }, "Error updating goal");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.delete("/goals/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    await db.delete(goalsTable).where(eq(goalsTable.id, id));
    res.status(204).send();
  } catch (err) {
    req.log.error({ err }, "Error deleting goal");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/goals/:id/contribute", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const parsed = ContributeToGoalBody.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: "Invalid input" });

    const [existing] = await db.select().from(goalsTable).where(eq(goalsTable.id, id));
    if (!existing) return res.status(404).json({ error: "Not found" });

    const newAmount = parseFloat(existing.currentAmount) + parsed.data.amount;
    const isCompleted = newAmount >= parseFloat(existing.targetAmount);

    const [row] = await db
      .update(goalsTable)
      .set({
        currentAmount: String(newAmount),
        status: isCompleted ? "completed" : existing.status,
      })
      .where(eq(goalsTable.id, id))
      .returning();

    res.json(formatGoal(row));
  } catch (err) {
    req.log.error({ err }, "Error contributing to goal");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
