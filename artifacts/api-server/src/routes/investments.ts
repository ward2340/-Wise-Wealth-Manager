import { Router } from "express";
import { SimulateInvestmentBody } from "@workspace/api-zod";

const router = Router();

router.post("/investments/simulate", async (req, res) => {
  try {
    const parsed = SimulateInvestmentBody.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: "Invalid input", details: parsed.error.issues });

    const { initialAmount, monthlyContribution, annualReturnRate, years, type } = parsed.data;
    const monthlyRate = annualReturnRate / 100 / 12;

    const riskMap: Record<string, "low" | "medium" | "high"> = {
      savings: "low",
      bonds: "low",
      mixed: "medium",
      realEstate: "medium",
      stocks: "high",
    };

    const yearlyBreakdown = [];
    let balance = initialAmount;
    let totalContributed = initialAmount;

    for (let year = 1; year <= years; year++) {
      for (let month = 0; month < 12; month++) {
        balance = balance * (1 + monthlyRate) + monthlyContribution;
        totalContributed += monthlyContribution;
      }
      yearlyBreakdown.push({
        year,
        balance: Math.round(balance * 100) / 100,
        contributions: Math.round(totalContributed * 100) / 100,
        returns: Math.round((balance - totalContributed) * 100) / 100,
      });
    }

    res.json({
      finalAmount: Math.round(balance * 100) / 100,
      totalContributed: Math.round(totalContributed * 100) / 100,
      totalReturns: Math.round((balance - totalContributed) * 100) / 100,
      yearlyBreakdown,
      riskLevel: riskMap[type] ?? "medium",
    });
  } catch (err) {
    req.log.error({ err }, "Error simulating investment");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/investments/portfolio", async (_req, res) => {
  // Static simulated portfolio for demo purposes
  res.json({
    totalValue: 125000,
    totalGain: 18500,
    gainPercentage: 17.4,
    positions: [
      { name: "أسهم محلية", allocation: 40, value: 50000, gain: 8200 },
      { name: "صناديق استثمار", allocation: 30, value: 37500, gain: 5100 },
      { name: "عقارات", allocation: 20, value: 25000, gain: 3800 },
      { name: "سندات", allocation: 10, value: 12500, gain: 1400 },
    ],
  });
});

export default router;
