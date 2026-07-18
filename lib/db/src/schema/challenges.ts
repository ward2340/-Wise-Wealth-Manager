import { pgTable, serial, text, numeric, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const challengesTable = pgTable("challenges", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  type: text("type", { enum: ["saving", "spending", "learning", "streak"] }).notNull(),
  target: numeric("target", { precision: 12, scale: 2 }).notNull(),
  progress: numeric("progress", { precision: 12, scale: 2 }).notNull().default("0"),
  points: integer("points").notNull().default(100),
  status: text("status", { enum: ["available", "active", "completed", "failed"] }).notNull().default("available"),
  badge: text("badge"),
  startDate: text("start_date"),
  endDate: text("end_date").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertChallengeSchema = createInsertSchema(challengesTable).omit({ id: true, createdAt: true });
export type InsertChallenge = z.infer<typeof insertChallengeSchema>;
export type Challenge = typeof challengesTable.$inferSelect;
