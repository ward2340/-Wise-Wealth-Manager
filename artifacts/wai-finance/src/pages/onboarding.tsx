import { useState } from "react";
import { useLocation } from "wouter";
import { User, Building2, Check, Calendar, DollarSign, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

/* ──────────────────────────────────────────
   Data
─────────────────────────────────────────── */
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

/* ──────────────────────────────────────────
   Sub-components
─────────────────────────────────────────── */
/** Step dots — 2 steps for individual path */
function StepDots({ current }: { current: 0 | 1 }) {
  return (
    <div className="flex items-center gap-2 justify-center mt-8">
      {[0, 1].map(i => (
        <div
          key={i}
          style={{
            height: "6px",
            borderRadius: "9999px",
            transition: "all 0.35s ease",
            width: current === i ? "28px" : "8px",
            background: current === i ? "#8B5CF6" : "rgba(255,255,255,0.18)",
          }}
        />
      ))}
    </div>
  );
}

/** Shared page wrapper with aurora orbs */
function Page({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden"
      dir="rtl"
      style={{ background: "#05091F" }}
    >
      {/* Orbs */}
      <div className="pointer-events-none absolute" style={{ top: "-200px", right: "-130px", width: "520px", height: "520px", borderRadius: "50%", background: "radial-gradient(circle, rgba(139,92,246,0.18) 0%, transparent 70%)", filter: "blur(60px)" }} />
      <div className="pointer-events-none absolute" style={{ bottom: "-160px", left: "-110px", width: "460px", height: "460px", borderRadius: "50%", background: "radial-gradient(circle, rgba(16,185,129,0.14) 0%, transparent 70%)", filter: "blur(60px)" }} />
      <div className="fixed inset-0 dot-grid opacity-30 pointer-events-none" />
      <div className="relative z-10 w-full max-w-3xl flex flex-col items-center animate-fade-up">
        {children}
      </div>
    </div>
  );
}

/** Logo header */
function Logo() {
  return (
    <div className="flex flex-col items-center mb-6">
      <div className="flex items-center gap-3 mb-1">
        <span
          className="text-4xl font-black"
          style={{ background: "linear-gradient(135deg,#ffffff 30%,#8B5CF6 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}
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
      <p className="text-xs tracking-widest font-semibold" style={{ color: "rgba(139,92,246,0.7)", letterSpacing: "0.2em" }}>
        FINANCIAL INTELLIGENCE PLATFORM
      </p>
    </div>
  );
}

/* ──────────────────────────────────────────
   Main component
─────────────────────────────────────────── */
export default function OnboardingPage(props: { onComplete?: () => void }) {
  const [, setLocation] = useLocation();

  // 0 = choose account type, 1 = personal data form (individual only)
  const [step, setStep] = useState<0 | 1>(0);

  const [form, setForm] = useState({ name: "", age: "", salary: "", gender: "male" });

  const complete = () => {
    try {
      localStorage.setItem("wai-user-profile", JSON.stringify(form));
      localStorage.setItem("wai-onboarding-complete", "true");
    } catch {}
    props.onComplete?.();
    setLocation("/");
  };

  /* ══════════════════════════════════════════
     STEP 0 — Account Type Selection
  ══════════════════════════════════════════ */
  if (step === 0) {
    return (
      <Page>
        <Logo />
        <h1 className="text-3xl font-bold text-white mb-2">اختر نوع حسابك</h1>
        <p className="text-sm mb-10" style={{ color: "rgba(255,255,255,0.45)" }}>
          منصة وعي مصممة لكلٍّ من الأفراد والمؤسسات
        </p>

        <div className="grid md:grid-cols-2 gap-5 w-full">

          {/* ── Individual ── */}
          <div
            className="flex flex-col p-6 rounded-2xl cursor-pointer transition-all duration-300"
            style={{ background: "rgba(15,18,40,0.85)", border: "1px solid rgba(139,92,246,0.25)", backdropFilter: "blur(20px)", boxShadow: "0 0 40px rgba(139,92,246,0.07)" }}
            onClick={() => setStep(1)}
            onMouseEnter={e => { const el = e.currentTarget as HTMLDivElement; el.style.border = "1px solid rgba(139,92,246,0.5)"; el.style.boxShadow = "0 0 50px rgba(139,92,246,0.15)"; }}
            onMouseLeave={e => { const el = e.currentTarget as HTMLDivElement; el.style.border = "1px solid rgba(139,92,246,0.25)"; el.style.boxShadow = "0 0 40px rgba(139,92,246,0.07)"; }}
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
                ابدأ الآن <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>

          {/* ── Institution ── */}
          <div
            className="flex flex-col p-6 rounded-2xl cursor-pointer transition-all duration-300"
            style={{ background: "rgba(15,18,40,0.85)", border: "1px solid rgba(255,255,255,0.08)", backdropFilter: "blur(20px)" }}
            onClick={() => setLocation("/institution-register")}
            onMouseEnter={e => { const el = e.currentTarget as HTMLDivElement; el.style.border = "1px solid rgba(245,158,11,0.35)"; el.style.boxShadow = "0 0 40px rgba(245,158,11,0.08)"; }}
            onMouseLeave={e => { const el = e.currentTarget as HTMLDivElement; el.style.border = "1px solid rgba(255,255,255,0.08)"; el.style.boxShadow = "none"; }}
          >
            <div className="flex items-center justify-between mb-5">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: "rgba(245,158,11,0.18)", border: "1px solid rgba(245,158,11,0.3)" }}>
                <Building2 className="w-6 h-6" style={{ color: "#F59E0B" }} />
              </div>
              <span className="text-xs font-bold px-3 py-1 rounded-full" style={{ background: "rgba(245,158,11,0.18)", color: "#F59E0B", border: "1px solid rgba(245,158,11,0.3)" }}>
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
                  <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "rgba(245,158,11,0.15)" }}>
                    <Check className="w-3 h-3" style={{ color: "#F59E0B" }} />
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
                ابدأ الآن <ArrowRight className="w-3.5 h-3.5" />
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
      </Page>
    );
  }

  /* ══════════════════════════════════════════
     STEP 1 — Personal Data Form (Individual)
  ══════════════════════════════════════════ */
  return (
    <Page>
      <Logo />

      <div
        className="w-full max-w-md rounded-2xl p-8"
        style={{ background: "rgba(15,18,40,0.9)", border: "1px solid rgba(255,255,255,0.08)", backdropFilter: "blur(20px)" }}
      >
        {/* Back */}
        <button
          onClick={() => setStep(0)}
          className="flex items-center gap-1.5 text-sm mb-6 transition-colors"
          style={{ color: "rgba(255,255,255,0.4)" }}
          onMouseEnter={e => ((e.currentTarget as HTMLButtonElement).style.color = "#fff")}
          onMouseLeave={e => ((e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.4)")}
        >
          <ArrowRight className="w-4 h-4 rotate-180" />
          العودة
        </button>

        {/* Heading */}
        <div className="text-right mb-7">
          <h2 className="text-2xl font-bold text-white">من أنت؟</h2>
          <p className="mt-1 text-sm" style={{ color: "rgba(255,255,255,0.45)" }}>
            نبني تجربتك بناءً على هويتك
          </p>
        </div>

        <form
          onSubmit={e => { e.preventDefault(); complete(); }}
          className="space-y-5"
        >
          {/* Name */}
          <div>
            <div className="flex items-center justify-end gap-1.5 mb-1.5">
              <label className="text-sm font-medium" style={{ color: "rgba(255,255,255,0.6)" }}>الاسم الكامل</label>
              <User className="w-4 h-4" style={{ color: "rgba(255,255,255,0.35)" }} />
            </div>
            <Input
              required
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              className="h-12 text-right"
              style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "#fff" }}
              placeholder="أدخل اسمك"
            />
          </div>

          {/* Age */}
          <div>
            <div className="flex items-center justify-end gap-1.5 mb-1.5">
              <label className="text-sm font-medium" style={{ color: "rgba(255,255,255,0.6)" }}>العمر</label>
              <Calendar className="w-4 h-4" style={{ color: "rgba(255,255,255,0.35)" }} />
            </div>
            <Input
              required
              type="text"
              inputMode="numeric"
              value={form.age}
              onChange={e => setForm({ ...form, age: e.target.value.replace(/\D/g, "") })}
              className="h-12 text-right"
              style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "#fff" }}
              placeholder="كم عمرك؟"
            />
          </div>

          {/* Gender */}
          <div>
            <div className="flex items-center justify-end gap-1.5 mb-2">
              <label className="text-sm font-medium" style={{ color: "rgba(255,255,255,0.6)" }}>الجنس</label>
              <User className="w-4 h-4" style={{ color: "rgba(255,255,255,0.35)" }} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              {(["male", "female"] as const).map(g => (
                <div
                  key={g}
                  onClick={() => setForm({ ...form, gender: g })}
                  className="h-12 rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-all text-sm font-semibold select-none"
                  style={{
                    background: form.gender === g ? "rgba(139,92,246,0.22)" : "rgba(255,255,255,0.04)",
                    border: form.gender === g ? "1px solid rgba(139,92,246,0.55)" : "1px solid rgba(255,255,255,0.09)",
                    color: form.gender === g ? "#c4b5fd" : "rgba(255,255,255,0.5)",
                  }}
                >
                  <span>{g === "male" ? "👨" : "👩"}</span>
                  <span>{g === "male" ? "ذكر" : "أنثى"}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Salary */}
          <div>
            <div className="flex items-center justify-end gap-1.5 mb-1.5">
              <div className="flex items-center gap-1.5">
                <span className="text-xs px-2 py-0.5 rounded-full font-bold" style={{ background: "rgba(139,92,246,0.22)", color: "#a78bfa" }}>
                  مطلوب
                </span>
                <label className="text-sm font-medium" style={{ color: "rgba(255,255,255,0.6)" }}>الراتب الشهري (ريال)</label>
              </div>
              <DollarSign className="w-4 h-4" style={{ color: "rgba(255,255,255,0.35)" }} />
            </div>
            <Input
              required
              type="text"
              inputMode="numeric"
              value={form.salary}
              onChange={e => setForm({ ...form, salary: e.target.value.replace(/\D/g, "") })}
              className="h-12 text-right"
              style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "#fff" }}
              placeholder="مثال: ١٢٠٠٠"
            />
            <p className="text-xs mt-1.5 text-right" style={{ color: "rgba(255,255,255,0.28)" }}>
              يستخدمه الذكاء الاصطناعي لتوليد توصيات الميزانية والادخار والتوأم المالي
            </p>
          </div>

          {/* Submit */}
          <Button
            type="submit"
            className="w-full h-12 text-base font-bold border-none mt-2"
            style={{
              background: "linear-gradient(135deg,#8B5CF6,#6D28D9)",
              color: "#fff",
              boxShadow: "0 0 32px rgba(139,92,246,0.35)",
            }}
          >
            ابدأ تجربتك ←
          </Button>
        </form>
      </div>

      <StepDots current={1} />
    </Page>
  );
}
