import { useState } from "react";
import { useLocation } from "wouter";
import { User, Building2, ArrowLeft, Check, Calendar, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

/* ─── Feature list for intro slide ─── */
const platformFeatures = [
  {
    emoji: "🧠",
    title: "ذكاء اصطناعي مُتخصص",
    sub: "يفهم سلوكك المالي ويبني بأنماطك",
    color: "#8B5CF6",
    bg: "rgba(139,92,246,0.12)",
  },
  {
    emoji: "⚡",
    title: "إنذار مبكر في الوقت الفعلي",
    sub: "تحذرك قبل أن تقع الأزمة",
    color: "#F59E0B",
    bg: "rgba(245,158,11,0.12)",
  },
  {
    emoji: "🎮",
    title: "محاكي القرارات",
    sub: "جرب قراراتك المالية قبل تنفيذها",
    color: "#10B981",
    bg: "rgba(16,185,129,0.12)",
  },
  {
    emoji: "🎓",
    title: "أكاديمية مالية تفاعلية",
    sub: "دروس قصيرة تحوّلك لخبير",
    color: "#EC4899",
    bg: "rgba(236,72,153,0.12)",
  },
];

/* ─── Account-type card data ─── */
const individualFeatures = [
  "لوحة تحكم مالية شخصية",
  "مساعد AI مخصص",
  "توأم مالي رقمي",
  "أكاديمية مالية تفاعلية",
];
const institutionFeatures = [
  "لوحة تحليلات مؤسسية",
  "تقارير الوعي المالي للموظفين",
  "توصيات AI جماعية",
  "خطط اشتراك مرنة",
];

/* ─── Shared styles ─── */
const CARD_STYLE: React.CSSProperties = {
  background: "rgba(15,18,40,0.85)",
  border: "1px solid rgba(255,255,255,0.08)",
  backdropFilter: "blur(20px)",
};

export default function OnboardingPage(props: { onComplete?: () => void }) {
  const [, setLocation] = useLocation();
  // step 0 = intro splash, 1 = account type, 2 = individual form
  const [step, setStep] = useState<0 | 1 | 2>(0);

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    salary: "",
    gender: "male",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      localStorage.setItem("wai-user-profile", JSON.stringify(formData));
      localStorage.setItem("wai-onboarding-complete", "true");
      props.onComplete?.();
      setLocation("/");
    } catch (err) {
      console.error(err);
    }
  };

  /* Dot progress indicator: 3 steps */
  const StepDots = () => (
    <div className="flex items-center gap-2 justify-center mt-8">
      {[0, 1, 2].map(i => (
        <div
          key={i}
          style={{
            height: "6px",
            borderRadius: "9999px",
            transition: "all 0.3s ease",
            width: step === i ? "28px" : "8px",
            background: step === i ? "#8B5CF6" : "rgba(255,255,255,0.2)",
          }}
        />
      ))}
    </div>
  );

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden"
      dir="rtl"
      style={{ background: "#05091F" }}
    >
      {/* Aurora orbs */}
      <div
        className="pointer-events-none absolute"
        style={{
          top: "-200px", right: "-130px",
          width: "520px", height: "520px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(139,92,246,0.18) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      <div
        className="pointer-events-none absolute"
        style={{
          bottom: "-160px", left: "-110px",
          width: "460px", height: "460px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(16,185,129,0.14) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      <div className="fixed inset-0 dot-grid opacity-30 pointer-events-none" />

      <div className="relative z-10 w-full max-w-3xl flex flex-col items-center animate-fade-up">

        {/* ════════════════════════════════════════
            STEP 0 — Intro / Platform Features
        ════════════════════════════════════════ */}
        {step === 0 && (
          <>
            {/* Logo */}
            <div className="flex items-center gap-3 mb-1">
              <span
                className="text-4xl font-black"
                style={{
                  background: "linear-gradient(135deg,#ffffff 30%,#8B5CF6 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                وعي
              </span>
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl"
                style={{ background: "rgba(139,92,246,0.25)", border: "1px solid rgba(139,92,246,0.4)" }}
              >
                🧠
              </div>
            </div>
            <p
              className="text-xs tracking-widest font-semibold mb-10"
              style={{ color: "rgba(139,92,246,0.7)", letterSpacing: "0.2em" }}
            >
              FINANCIAL INTELLIGENCE PLATFORM
            </p>

            {/* Main card */}
            <div className="w-full rounded-2xl p-8" style={CARD_STYLE}>
              <h1 className="text-3xl font-bold text-white mb-2 text-center leading-tight">
                مرحباً في المستقبل المالي
              </h1>
              <p className="text-center text-sm mb-8" style={{ color: "rgba(255,255,255,0.45)" }}>
                منصة وعي – الذكاء الاصطناعي في خدمة ثروتك
              </p>

              {/* Feature rows */}
              <div className="space-y-3">
                {platformFeatures.map(f => (
                  <div
                    key={f.title}
                    className="flex items-center gap-4 p-4 rounded-xl"
                    style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}
                  >
                    {/* Text — right side (RTL) */}
                    <div className="flex-1 text-right">
                      <p className="text-white font-semibold text-sm">{f.title}</p>
                      <p className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.4)" }}>{f.sub}</p>
                    </div>
                    {/* Icon */}
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                      style={{ background: f.bg, border: `1px solid ${f.color}30` }}
                    >
                      {f.emoji}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="mt-8 flex flex-col items-center gap-4 w-full max-w-xs">
              <button
                onClick={() => {
                  try {
                    localStorage.setItem("wai-onboarding-complete", "true");
                  } catch {}
                  props.onComplete?.();
                  setLocation("/");
                }}
                className="flex items-center gap-2 px-8 py-3 rounded-full font-bold text-white text-sm transition-all hover:scale-105"
                style={{
                  background: "linear-gradient(135deg,#8B5CF6,#6D28D9)",
                  boxShadow: "0 0 30px rgba(139,92,246,0.4)",
                }}
              >
                <span>←</span>
                <span>التالي</span>
              </button>
            </div>

            <StepDots />
          </>
        )}

        {/* ════════════════════════════════════════
            STEP 1 — Account Type Selection
        ════════════════════════════════════════ */}
        {step === 1 && (
          <>
            {/* Logo */}
            <div className="flex items-center gap-3 mb-4">
              <span
                className="text-4xl font-black"
                style={{
                  background: "linear-gradient(135deg,#ffffff 30%,#8B5CF6 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                وعي
              </span>
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl"
                style={{ background: "rgba(139,92,246,0.25)", border: "1px solid rgba(139,92,246,0.4)" }}
              >
                🧠
              </div>
            </div>

            <h1 className="text-3xl font-bold text-white mb-2">اختر نوع حسابك</h1>
            <p className="text-sm mb-10" style={{ color: "rgba(255,255,255,0.45)" }}>
              منصة وعي مصممة لكلٍّ من الأفراد والمؤسسات
            </p>

            {/* Cards */}
            <div className="grid md:grid-cols-2 gap-5 w-full">

              {/* Institution Card */}
              <div
                className="flex flex-col p-6 rounded-2xl cursor-pointer transition-all duration-300"
                style={{ ...CARD_STYLE }}
                onClick={() => setLocation("/institution-register")}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.border = "1px solid rgba(245,158,11,0.35)";
                  el.style.boxShadow = "0 0 40px rgba(245,158,11,0.08)";
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.border = "1px solid rgba(255,255,255,0.08)";
                  el.style.boxShadow = "none";
                }}
              >
                <div className="flex items-center justify-between mb-5">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ background: "rgba(245,158,11,0.18)", border: "1px solid rgba(245,158,11,0.3)" }}
                  >
                    <Building2 className="w-6 h-6" style={{ color: "#F59E0B" }} />
                  </div>
                  <span
                    className="text-xs font-bold px-3 py-1 rounded-full"
                    style={{ background: "rgba(245,158,11,0.18)", color: "#F59E0B", border: "1px solid rgba(245,158,11,0.3)" }}
                  >
                    اشتراك شهري
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">حساب مؤسسي</h2>
                <p className="text-sm mb-6 leading-relaxed" style={{ color: "rgba(255,255,255,0.45)" }}>
                  للشركات والمؤسسات الراغبة في رفع الوعي المالي لموظفيها
                </p>
                <ul className="space-y-3 mb-8 flex-1">
                  {institutionFeatures.map(f => (
                    <li key={f} className="flex items-center gap-3 text-sm" style={{ color: "rgba(255,255,255,0.75)" }}>
                      <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "rgba(139,92,246,0.25)" }}>
                        <Check className="w-3 h-3" style={{ color: "#8B5CF6" }} />
                      </div>
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="flex items-center justify-between pt-4" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "rgba(245,158,11,0.12)" }}>
                    <Building2 className="w-4 h-4" style={{ color: "#F59E0B" }} />
                  </div>
                  <span className="text-sm font-semibold flex items-center gap-1" style={{ color: "#F59E0B" }}>
                    ابدأ الآن <span>←</span>
                  </span>
                </div>
              </div>

              {/* Individual Card */}
              <div
                className="flex flex-col p-6 rounded-2xl cursor-pointer transition-all duration-300"
                style={{ background: "rgba(15,18,40,0.85)", border: "1px solid rgba(139,92,246,0.25)", backdropFilter: "blur(20px)", boxShadow: "0 0 40px rgba(139,92,246,0.07)" }}
                onClick={() => setStep(2)}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.border = "1px solid rgba(139,92,246,0.5)";
                  el.style.boxShadow = "0 0 50px rgba(139,92,246,0.15)";
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.border = "1px solid rgba(139,92,246,0.25)";
                  el.style.boxShadow = "0 0 40px rgba(139,92,246,0.07)";
                }}
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: "rgba(139,92,246,0.2)", border: "1px solid rgba(139,92,246,0.35)" }}>
                    <User className="w-6 h-6" style={{ color: "#8B5CF6" }} />
                  </div>
                  <span className="text-xs font-bold px-3 py-1 rounded-full" style={{ background: "rgba(16,185,129,0.18)", color: "#10B981", border: "1px solid rgba(16,185,129,0.3)" }}>
                    مجاني
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">حساب فردي</h2>
                <p className="text-sm mb-6 leading-relaxed" style={{ color: "rgba(255,255,255,0.45)" }}>
                  للأفراد الراغبين في إدارة أموالهم الشخصية بذكاء
                </p>
                <ul className="space-y-3 mb-8 flex-1">
                  {individualFeatures.map(f => (
                    <li key={f} className="flex items-center gap-3 text-sm" style={{ color: "rgba(255,255,255,0.75)" }}>
                      <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "rgba(139,92,246,0.25)" }}>
                        <Check className="w-3 h-3" style={{ color: "#8B5CF6" }} />
                      </div>
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="flex items-center justify-between pt-4" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "rgba(139,92,246,0.15)" }}>
                    <User className="w-4 h-4" style={{ color: "#8B5CF6" }} />
                  </div>
                  <span className="text-sm font-semibold flex items-center gap-1" style={{ color: "#8B5CF6" }}>
                    ابدأ الآن <span>←</span>
                  </span>
                </div>
              </div>
            </div>

            <p className="mt-8 text-xs text-center" style={{ color: "rgba(255,255,255,0.28)" }}>
              بإنشاء حساب، أنت توافق على{" "}
              <span className="underline cursor-pointer" style={{ color: "rgba(255,255,255,0.5)" }}>سياسة الخصوصية</span>
              {" "}و{" "}
              <span className="underline cursor-pointer" style={{ color: "rgba(255,255,255,0.5)" }}>شروط الاستخدام</span>
            </p>

            <StepDots />
          </>
        )}

        {/* ════════════════════════════════════════
            STEP 2 — "من أنت؟" Profile Form
        ════════════════════════════════════════ */}
        {step === 2 && (
          <>
            {/* Logo */}
            <div className="flex items-center gap-3 mb-1">
              <span
                className="text-4xl font-black"
                style={{
                  background: "linear-gradient(135deg,#ffffff 30%,#8B5CF6 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                وعي
              </span>
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl"
                style={{ background: "rgba(139,92,246,0.25)", border: "1px solid rgba(139,92,246,0.4)" }}
              >
                🧠
              </div>
            </div>
            <p
              className="text-xs tracking-widest font-semibold mb-8"
              style={{ color: "rgba(139,92,246,0.7)", letterSpacing: "0.2em" }}
            >
              FINANCIAL INTELLIGENCE PLATFORM
            </p>

            <div
              className="w-full max-w-xl rounded-2xl p-8 animate-fade-up"
              style={{ background: "rgba(15,18,40,0.9)", border: "1px solid rgba(255,255,255,0.08)", backdropFilter: "blur(20px)" }}
            >
              {/* Header */}
              <div className="text-right mb-7">
                <h2 className="text-2xl font-bold text-white">من أنت؟</h2>
                <p className="mt-1 text-sm" style={{ color: "rgba(255,255,255,0.45)" }}>
                  نبني تجربتك بناءً على هويتك
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">

                {/* ── Name ── */}
                <div>
                  <div className="flex items-center justify-end gap-1.5 mb-1.5">
                    <label className="text-sm font-medium" style={{ color: "rgba(255,255,255,0.65)" }}>الاسم الكامل</label>
                    <User className="w-4 h-4" style={{ color: "rgba(255,255,255,0.4)" }} />
                  </div>
                  <Input
                    required
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    className="h-12 text-right"
                    style={{
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      color: "#fff",
                    }}
                    placeholder="أدخل اسمك"
                  />
                </div>

                {/* ── Age ── */}
                <div>
                  <div className="flex items-center justify-end gap-1.5 mb-1.5">
                    <label className="text-sm font-medium" style={{ color: "rgba(255,255,255,0.65)" }}>العمر</label>
                    <Calendar className="w-4 h-4" style={{ color: "rgba(255,255,255,0.4)" }} />
                  </div>
                  <Input
                    required
                    type="text"
                    inputMode="numeric"
                    value={formData.age}
                    onChange={e => setFormData({ ...formData, age: e.target.value.replace(/\D/g, "") })}
                    className="h-12 text-right"
                    style={{
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      color: "#fff",
                    }}
                    placeholder="كم عمرك؟"
                  />
                </div>

                {/* ── Gender ── */}
                <div>
                  <div className="flex items-center justify-end gap-1.5 mb-2">
                    <label className="text-sm font-medium" style={{ color: "rgba(255,255,255,0.65)" }}>الجنس</label>
                    <User className="w-4 h-4" style={{ color: "rgba(255,255,255,0.4)" }} />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {(["male", "female"] as const).map(g => (
                      <div
                        key={g}
                        onClick={() => setFormData({ ...formData, gender: g })}
                        className="h-12 rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-all text-sm font-semibold"
                        style={{
                          background: formData.gender === g ? "rgba(139,92,246,0.22)" : "rgba(255,255,255,0.04)",
                          border: formData.gender === g
                            ? "1px solid rgba(139,92,246,0.55)"
                            : "1px solid rgba(255,255,255,0.09)",
                          color: formData.gender === g ? "#c4b5fd" : "rgba(255,255,255,0.5)",
                        }}
                      >
                        <span>{g === "male" ? "👨" : "👩"}</span>
                        <span>{g === "male" ? "ذكر" : "أنثى"}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* ── Salary ── */}
                <div>
                  <div className="flex items-center justify-end gap-1.5 mb-1.5">
                    <div className="flex items-center gap-1.5">
                      <span
                        className="text-xs px-2 py-0.5 rounded-full font-bold"
                        style={{ background: "rgba(139,92,246,0.22)", color: "#a78bfa" }}
                      >
                        مطلوب
                      </span>
                      <label className="text-sm font-medium" style={{ color: "rgba(255,255,255,0.65)" }}>
                        الراتب الشهري (ريال)
                      </label>
                    </div>
                    <DollarSign className="w-4 h-4" style={{ color: "rgba(255,255,255,0.4)" }} />
                  </div>
                  <Input
                    required
                    type="text"
                    inputMode="numeric"
                    value={formData.salary}
                    onChange={e => setFormData({ ...formData, salary: e.target.value.replace(/\D/g, "") })}
                    className="h-12 text-right"
                    style={{
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      color: "#fff",
                    }}
                    placeholder="مثال: ١٢٠٠٠"
                  />
                  <p className="text-xs mt-1.5 text-right" style={{ color: "rgba(255,255,255,0.3)" }}>
                    يستخدمه الذكاء الاصطناعي لتوليد توصيات الميزانية والادخار والتوأم المالي
                  </p>
                </div>

                {/* ── Submit ── */}
                <Button
                  type="submit"
                  className="w-full h-12 text-base font-bold border-none mt-1"
                  style={{
                    background: "linear-gradient(135deg,#8B5CF6,#6D28D9)",
                    color: "#fff",
                    boxShadow: "0 0 30px rgba(139,92,246,0.35)",
                  }}
                >
                  ابدأ رحلتك ←
                </Button>
              </form>
            </div>

            <StepDots />
          </>
        )}
      </div>
    </div>
  );
}
