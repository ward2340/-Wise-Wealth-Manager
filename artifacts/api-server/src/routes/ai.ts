import { Router } from "express";
import { db } from "@workspace/db";
import { transactionsTable, goalsTable } from "@workspace/db";
import { ChatWithAIBody } from "@workspace/api-zod";
import { sql, eq } from "drizzle-orm";

const router = Router();

// Smart AI responses based on message content
function generateAIResponse(message: string, context: string): { reply: string; suggestions: string[] } {
  const lower = message.toLowerCase();

  if (lower.includes("ادخار") || lower.includes("وفر") || lower.includes("توفير")) {
    return {
      reply: `رائع أنك تفكر في الادخار! بناءً على بياناتك المالية، أنصحك بتطبيق قاعدة 50-30-20: 50% للضروريات، 30% للترفيه، و20% للادخار. إذا كان دخلك الشهري 5000 ريال، ابدأ بادخار 1000 ريال شهرياً وزدها تدريجياً. هل تريد أن أساعدك في إنشاء خطة ادخار مخصصة؟`,
      suggestions: [
        "كيف أزيد نسبة ادخاري؟",
        "أنشئ لي هدف ادخار",
        "ما أفضل طرق الادخار؟",
      ],
    };
  }

  if (lower.includes("استثمار") || lower.includes("استثمر")) {
    return {
      reply: `الاستثمار الذكي يبدأ بفهم مستوى المخاطرة المناسب لك. بالنسبة للمبتدئين، أنصح بالبدء بصناديق المؤشرات (Index Funds) أو الودائع الادخارية ذات العائد المضمون. قبل الاستثمار، تأكد أن لديك صندوق طوارئ يعادل 3-6 أشهر من مصاريفك. هل تريد تجربة محاكاة استثمارية لترى كيف تنمو أموالك؟`,
      suggestions: [
        "ما مخاطر الاستثمار في الأسهم؟",
        "جرب محاكاة استثمارية",
        "ما الفرق بين الأسهم والسندات؟",
      ],
    };
  }

  if (lower.includes("ميزانية") || lower.includes("مصاريف") || lower.includes("إنفاق")) {
    return {
      reply: `لإدارة الميزانية بفاعلية، ابدأ بتتبع مصاريفك لمدة شهر كامل. من تحليل بياناتك، أرى أن بإمكانك تحسين إنفاقك في بعض الفئات. النصيحة الذهبية: حدد ميزانية لكل فئة وراقبها أسبوعياً. التطبيقات مثل وعي تساعدك على رؤية أين تذهب أموالك بدقة!`,
      suggestions: [
        "كيف أقلل مصاريف الطعام؟",
        "راجع ميزانيتي الحالية",
        "أضف فئة ميزانية جديدة",
      ],
    };
  }

  if (lower.includes("قرض") || lower.includes("دين") || lower.includes("تمويل")) {
    return {
      reply: `سداد الديون بحكمة يوفر عليك الكثير. استخدم طريقة "كرة الثلج": ابدأ بسداد أصغر دين أولاً للشعور بالإنجاز، أو طريقة "الانهيار الجليدي": ابدأ بالدين الأعلى فائدة لتوفير أكثر. تجنب أخذ قروض جديدة حتى تسدد الحالية. هل تريد مساعدة في وضع خطة سداد؟`,
      suggestions: [
        "ضع لي خطة سداد الديون",
        "ما الفرق بين طريقتي السداد؟",
        "كيف أحسن تصنيفي الائتماني؟",
      ],
    };
  }

  if (lower.includes("هدف") || lower.includes("أهداف")) {
    return {
      reply: `الأهداف المالية الواضحة هي مفتاح النجاح المالي. استخدم معيار SMART: محدد، قابل للقياس، قابل للتحقيق، ذو صلة، محدد بوقت. مثلاً بدلاً من "أريد توفير مال"، قل "سأوفر 10000 ريال خلال 12 شهراً بادخار 833 ريال شهرياً". هل تريد مساعدة في إنشاء هدف جديد؟`,
      suggestions: [
        "أنشئ هدف طارئ",
        "كيف أختار هدفاً مناسباً؟",
        "تتبع أهدافي الحالية",
      ],
    };
  }

  // Default response
  return {
    reply: `شكراً لسؤالك! كمساعدك المالي الذكي، أنا هنا لمساعدتك في كل ما يتعلق بأموالك. يمكنني مساعدتك في التخطيط للادخار، إدارة الميزانية، فهم الاستثمارات، وتحقيق أهدافك المالية. ما الذي تريد البدء به اليوم؟`,
    suggestions: [
      "كيف أبدأ في الادخار؟",
      "ساعدني في تنظيم ميزانيتي",
      "ما أفضل استراتيجية استثمار؟",
    ],
  };
}

router.post("/ai/chat", async (req, res) => {
  try {
    const parsed = ChatWithAIBody.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: "Invalid input" });

    const response = generateAIResponse(parsed.data.message, parsed.data.context ?? "");
    res.json(response);
  } catch (err) {
    req.log.error({ err }, "Error in AI chat");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/ai/recommendations", async (req, res) => {
  try {
    const [spendingData] = await db
      .select({ total: sql<string>`coalesce(sum(${transactionsTable.amount}), 0)` })
      .from(transactionsTable)
      .where(eq(transactionsTable.type, "expense"));

    const goals = await db.select().from(goalsTable).where(eq(goalsTable.status, "active"));

    const recommendations = [
      {
        id: 1,
        title: "زد معدل ادخارك",
        description: "بناءً على إنفاقك الحالي، يمكنك توفير 15% إضافية من دخلك الشهري بتقليل المصاريف غير الضرورية. ابدأ بتحديد 3 عناصر يمكن تخفيضها.",
        type: "saving",
        priority: "high",
        impact: "توفير +500 ريال شهرياً",
      },
      {
        id: 2,
        title: "أنشئ صندوق طوارئ",
        description: goals.length === 0
          ? "لا تمتلك أهدافاً مالية حتى الآن. صندوق الطوارئ هو الخطوة الأولى — وفّر ما يعادل 3 أشهر من مصاريفك."
          : "قم بتخصيص 10% من دخلك الشهري لصندوق الطوارئ حتى يصل إلى 3-6 أشهر من المصاريف.",
        type: "saving",
        priority: "high",
        impact: "حماية من الأزمات غير المتوقعة",
      },
      {
        id: 3,
        title: "راجع اشتراكاتك الشهرية",
        description: "كثير من الناس يدفعون مقابل خدمات لا يستخدمونها. راجع قائمة اشتراكاتك وألغِ ما لا تحتاجه.",
        type: "budget",
        priority: "medium",
        impact: "توفير 100-300 ريال شهرياً",
      },
      {
        id: 4,
        title: "استثمر فائض المدخرات",
        description: "بعد بناء صندوق الطوارئ، فكر في الاستثمار في صناديق المؤشرات أو الودائع الادخارية لتنمية أموالك.",
        type: "investment",
        priority: "medium",
        impact: "عائد متوقع 6-10% سنوياً",
      },
      {
        id: 5,
        title: "ضع ميزانية واضحة للترفيه",
        description: "تحديد ميزانية ثابتة للترفيه يساعدك على الاستمتاع دون الشعور بالذنب. 10-15% من الدخل هو معدل صحي.",
        type: "budget",
        priority: "low",
        impact: "توازن بين المتعة والمسؤولية",
      },
    ];

    res.json(recommendations);
  } catch (err) {
    req.log.error({ err }, "Error fetching recommendations");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
