import { Router } from "express";
import { db } from "@workspace/db";
import { challengesTable } from "@workspace/db";
import { UpdateChallengeProgressBody } from "@workspace/api-zod";
import { eq, sql } from "drizzle-orm";

const router = Router();

const formatChallenge = (c: typeof challengesTable.$inferSelect) => ({
  id: c.id,
  title: c.title,
  description: c.description,
  type: c.type,
  target: parseFloat(c.target),
  progress: parseFloat(c.progress),
  points: c.points,
  status: c.status,
  badge: c.badge ?? null,
  startDate: c.startDate ?? null,
  endDate: c.endDate,
});

router.get("/challenges", async (req, res) => {
  try {
    const rows = await db.select().from(challengesTable).orderBy(sql`${challengesTable.createdAt} asc`);
    res.json(rows.map(formatChallenge));
  } catch (err) {
    req.log.error({ err }, "Error listing challenges");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/challenges/:id/join", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const [existing] = await db.select().from(challengesTable).where(eq(challengesTable.id, id));
    if (!existing) return res.status(404).json({ error: "Not found" });

    const now = new Date().toISOString().slice(0, 10);
    const [row] = await db
      .update(challengesTable)
      .set({ status: "active", startDate: now })
      .where(eq(challengesTable.id, id))
      .returning();

    res.json(formatChallenge(row));
  } catch (err) {
    req.log.error({ err }, "Error joining challenge");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.patch("/challenges/:id/progress", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const parsed = UpdateChallengeProgressBody.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: "Invalid input" });

    const [existing] = await db.select().from(challengesTable).where(eq(challengesTable.id, id));
    if (!existing) return res.status(404).json({ error: "Not found" });

    const newProgress = parsed.data.progress;
    const isCompleted = newProgress >= parseFloat(existing.target);

    const [row] = await db
      .update(challengesTable)
      .set({
        progress: String(newProgress),
        status: isCompleted ? "completed" : "active",
      })
      .where(eq(challengesTable.id, id))
      .returning();

    res.json(formatChallenge(row));
  } catch (err) {
    req.log.error({ err }, "Error updating challenge progress");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
