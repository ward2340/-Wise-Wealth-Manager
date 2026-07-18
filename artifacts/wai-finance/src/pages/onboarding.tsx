import { useState } from "react";
import { useLocation } from "wouter";
import { User, Building2, ArrowLeft, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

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

export default function OnboardingPage(props: { onComplete?: () => void }) {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState<1 | 2>(1);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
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
          top: "-180px",
          right: "-120px",
          width: "500px",
          height: "500px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(139,92,246,0.18) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      <div
        className="pointer-events-none absolute"
        style={{
          bottom: "-150px",
          left: "-100px",
          width: "450px",
          height: "450px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(16,185,129,0.14) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      {/* Dot grid */}
      <div className="fixed inset-0 dot-grid opacity-30 pointer-events-none" />

      <div className="relative z-10 w-full max-w-3xl flex flex-col items-center animate-fade-up">

        {step === 1 ? (
          <>
            {/* ── Logo ── */}
            <div className="flex items-center gap-3 mb-4">
              <span
                className="text-4xl font-black"
                style={{
                  background: "linear-gradient(135deg, #ffffff 30%, #8B5CF6 100%)",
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

            {/* ── Heading ── */}
            <h1 className="text-3xl font-bold text-white mb-2">اختر نوع حسابك</h1>
            <p className="text-white/50 text-base mb-10">
              منصة وعي مصممة لكلٍّ من الأفراد والمؤسسات
            </p>

            {/* ── Cards ── */}
            <div className="grid md:grid-cols-2 gap-5 w-full">

              {/* ── Institution Card ── */}
              <div
                className="flex flex-col p-6 rounded-2xl cursor-pointer group transition-all duration-300"
                style={{
                  background: "rgba(15,18,40,0.85)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  backdropFilter: "blur(20px)",
                }}
                onClick={() => setLocation("/institution-register")}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLDivElement).style.border = "1px solid rgba(245,158,11,0.35)";
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "0 0 40px rgba(245,158,11,0.08)";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLDivElement).style.border = "1px solid rgba(255,255,255,0.08)";
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
                }}
              >
                {/* Icon + Badge */}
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

                {/* Title + Description */}
                <h2 className="text-2xl font-bold text-white mb-2">حساب مؤسسي</h2>
                <p className="text-white/50 text-sm mb-6 leading-relaxed">
                  للشركات والمؤسسات الراغبة في رفع الوعي المالي لموظفيها
                </p>

                {/* Features */}
                <ul className="space-y-3 mb-8 flex-1">
                  {institutionFeatures.map(f => (
                    <li key={f} className="flex items-center gap-3 text-sm text-white/80">
                      <div
                        className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ background: "rgba(139,92,246,0.25)" }}
                      >
                        <Check className="w-3 h-3" style={{ color: "#8B5CF6" }} />
                      </div>
                      {f}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <div className="flex items-center justify-between pt-4" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{ background: "rgba(245,158,11,0.12)" }}
                  >
                    <Building2 className="w-4 h-4" style={{ color: "#F59E0B" }} />
                  </div>
                  <span className="text-sm font-semibold flex items-center gap-1" style={{ color: "#F59E0B" }}>
                    ابدأ الآن
                    <span>←</span>
                  </span>
                </div>
              </div>

              {/* ── Individual Card ── */}
              <div
                className="flex flex-col p-6 rounded-2xl cursor-pointer group transition-all duration-300"
                style={{
                  background: "rgba(15,18,40,0.85)",
                  border: "1px solid rgba(139,92,246,0.25)",
                  backdropFilter: "blur(20px)",
                  boxShadow: "0 0 40px rgba(139,92,246,0.07)",
                }}
                onClick={() => setStep(2)}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLDivElement).style.border = "1px solid rgba(139,92,246,0.5)";
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "0 0 50px rgba(139,92,246,0.15)";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLDivElement).style.border = "1px solid rgba(139,92,246,0.25)";
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "0 0 40px rgba(139,92,246,0.07)";
                }}
              >
                {/* Icon + Badge */}
                <div className="flex items-center justify-between mb-5">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ background: "rgba(139,92,246,0.2)", border: "1px solid rgba(139,92,246,0.35)" }}
                  >
                    <User className="w-6 h-6" style={{ color: "#8B5CF6" }} />
                  </div>
                  <span
                    className="text-xs font-bold px-3 py-1 rounded-full"
                    style={{ background: "rgba(16,185,129,0.18)", color: "#10B981", border: "1px solid rgba(16,185,129,0.3)" }}
                  >
                    مجاني
                  </span>
                </div>

                {/* Title + Description */}
                <h2 className="text-2xl font-bold text-white mb-2">حساب فردي</h2>
                <p className="text-white/50 text-sm mb-6 leading-relaxed">
                  للأفراد الراغبين في إدارة أموالهم الشخصية بذكاء
                </p>

                {/* Features */}
                <ul className="space-y-3 mb-8 flex-1">
                  {individualFeatures.map(f => (
                    <li key={f} className="flex items-center gap-3 text-sm text-white/80">
                      <div
                        className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ background: "rgba(139,92,246,0.25)" }}
                      >
                        <Check className="w-3 h-3" style={{ color: "#8B5CF6" }} />
                      </div>
                      {f}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <div className="flex items-center justify-between pt-4" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{ background: "rgba(139,92,246,0.15)" }}
                  >
                    <User className="w-4 h-4" style={{ color: "#8B5CF6" }} />
                  </div>
                  <span className="text-sm font-semibold flex items-center gap-1" style={{ color: "#8B5CF6" }}>
                    ابدأ الآن
                    <span>←</span>
                  </span>
                </div>
              </div>
            </div>

            {/* ── Footer ── */}
            <p className="mt-8 text-white/30 text-xs text-center">
              بإنشاء حساب، أنت توافق على{" "}
              <span className="text-white/50 underline cursor-pointer">سياسة الخصوصية</span>
              {" "}و{" "}
              <span className="text-white/50 underline cursor-pointer">شروط الاستخدام</span>
            </p>
          </>
        ) : (
          /* ── Step 2: Individual registration form ── */
          <div
            className="w-full max-w-xl rounded-2xl p-8 animate-fade-up"
            style={{
              background: "rgba(15,18,40,0.9)",
              border: "1px solid rgba(139,92,246,0.25)",
              backdropFilter: "blur(20px)",
            }}
          >
            <button
              onClick={() => setStep(1)}
              className="flex items-center gap-2 text-white/50 hover:text-white mb-6 transition-colors text-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>العودة</span>
            </button>

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white">إنشاء حساب فردي</h2>
              <p className="text-white/50 mt-1 text-sm">أدخل بياناتك للبدء بتجربة وعي</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="text-sm font-medium text-white/70 mb-1.5 block">الاسم الكامل</label>
                <Input
                  required
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  className="h-11"
                  style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "#fff" }}
                  placeholder="محمد عبدالله"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-white/70 mb-1.5 block">البريد الإلكتروني</label>
                <Input
                  type="email"
                  required
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                  className="h-11"
                  style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "#fff" }}
                  placeholder="mohamed@example.com"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-white/70 mb-1.5 block">كلمة المرور</label>
                <Input
                  type="password"
                  required
                  value={formData.password}
                  onChange={e => setFormData({ ...formData, password: e.target.value })}
                  className="h-11"
                  style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "#fff" }}
                  placeholder="••••••••"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-sm font-medium text-white/70">الراتب الشهري</label>
                  <span
                    className="text-xs px-2 py-0.5 rounded-full"
                    style={{ background: "rgba(139,92,246,0.2)", color: "#8B5CF6" }}
                  >
                    مطلوب
                  </span>
                </div>
                <Input
                  type="text"
                  inputMode="numeric"
                  required
                  value={formData.salary}
                  onChange={e => {
                    const val = e.target.value.replace(/\D/g, "");
                    setFormData({ ...formData, salary: val });
                  }}
                  className="h-11"
                  style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "#fff" }}
                  placeholder="مثال: 15000"
                />
                <p className="text-xs text-white/30 mt-1.5">
                  يستخدمه الذكاء الاصطناعي لتخصيص توصياتك المالية
                </p>
              </div>

              <div>
                <label className="text-sm font-medium text-white/70 mb-1.5 block">الجنس</label>
                <div className="grid grid-cols-2 gap-3">
                  {(["male", "female"] as const).map(g => (
                    <div
                      key={g}
                      onClick={() => setFormData({ ...formData, gender: g })}
                      className="p-3 rounded-xl text-center cursor-pointer transition-all text-sm font-medium"
                      style={{
                        background: formData.gender === g ? "rgba(139,92,246,0.2)" : "rgba(255,255,255,0.04)",
                        border: formData.gender === g ? "1px solid rgba(139,92,246,0.5)" : "1px solid rgba(255,255,255,0.08)",
                        color: formData.gender === g ? "#8B5CF6" : "rgba(255,255,255,0.5)",
                      }}
                    >
                      {g === "male" ? "ذكر" : "أنثى"}
                    </div>
                  ))}
                </div>
              </div>

              <Button
                type="submit"
                className="w-full h-11 text-base font-bold mt-2"
                style={{
                  background: "linear-gradient(135deg, #8B5CF6, #6D28D9)",
                  color: "#fff",
                  border: "none",
                  boxShadow: "0 0 30px rgba(139,92,246,0.35)",
                }}
              >
                ابدأ رحلتك
              </Button>
            </form>

            <p className="mt-6 text-white/30 text-xs text-center">
              بإنشاء حساب، أنت توافق على{" "}
              <span className="text-white/50 underline cursor-pointer">سياسة الخصوصية</span>
              {" "}و{" "}
              <span className="text-white/50 underline cursor-pointer">شروط الاستخدام</span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
