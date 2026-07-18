import { useState, useMemo } from "react";
import {
  Shield, ShieldCheck, AlertTriangle, Plus, TrendingUp,
  Wallet, Info, Target, Zap, Home, Stethoscope, Car, Briefcase
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine
} from "recharts";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

const MONTHLY_EXPENSES = 8500; // pulled from user data
const CURRENT_FUND = 15200;

const RISK_SCENARIOS = [
  { id: "job_loss",  icon: Briefcase,   label: "فقدان الوظيفة",    months: 6, color: "#EF4444", probability: "عالية لمن لديه قرض" },
  { id: "medical",   icon: Stethoscope, label: "طارئ طبي",          months: 3, color: "#F59E0B", probability: "متوسطة" },
  { id: "car",       icon: Car,         label: "تعطل السيارة",      months: 1, color: "#8B5CF6", probability: "مرتفعة" },
  { id: "home",      icon: Home,        label: "عطل منزلي مفاجئ",  months: 2, color: "#10B981", probability: "متوسطة" },
];

const CONTRIBUTION_OPTIONS = [500, 1000, 2000, 5000];

export default function EmergencyFund() {
  const { toast } = useToast();
  const [targetMonths, setTargetMonths] = useState(6);
  const [contribution, setContribution] = useState(1000);
  const [customContrib, setCustomContrib] = useState("");
  const [addOpen, setAddOpen] = useState(false);
  const [addAmount, setAddAmount] = useState("");

  const targetAmount = MONTHLY_EXPENSES * targetMonths;
  const progressPct = Math.min(100, (CURRENT_FUND / targetAmount) * 100);
  const remaining = Math.max(0, targetAmount - CURRENT_FUND);
  const effectiveContrib = parseFloat(customContrib) || contribution;
  const monthsToGoal = effectiveContrib > 0 ? Math.ceil(remaining / effectiveContrib) : 999;

  // Projection data
  const projectionData = useMemo(() => {
    const months = ["الآن", "شهر 1", "شهر 2", "شهر 3", "شهر 4", "شهر 5", "شهر 6",
      "شهر 7", "شهر 8", "شهر 9", "شهر 10", "شهر 11", "شهر 12"];
    return months.map((m, i) => ({
      month: m,
      value: Math.min(targetAmount, CURRENT_FUND + effectiveContrib * i),
      target: targetAmount,
    }));
  }, [effectiveContrib, targetAmount]);

  const getStatusColor = () => {
    if (progressPct >= 100) return { color: "text-emerald-400", bg: "bg-emerald-500/15", border: "border-emerald-500/25", label: "مكتمل" };
    if (progressPct >= 60)  return { color: "text-yellow-400",  bg: "bg-yellow-500/15",  border: "border-yellow-500/25",  label: "جيد" };
    return { color: "text-red-400", bg: "bg-red-500/15", border: "border-red-500/25", label: "يحتاج تقوية" };
  };
  const status = getStatusColor();

  return (
    <div className="space-y-8 pb-16 max-w-5xl mx-auto">
      {/* ── Header ── */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 animate-fade-up">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/15 flex items-center justify-center">
            <Shield className="w-5 h-5 text-emerald-400" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white/92">صندوق الطوارئ</h1>
            <p className="text-sm text-white/45">شبكة الأمان المالي الأولى لك ولعائلتك</p>
          </div>
        </div>
        <Dialog open={addOpen} onOpenChange={setAddOpen}>
          <DialogTrigger asChild>
            <Button className="gradient-btn text-white font-bold rounded-xl h-10 px-5">
              <Plus className="w-4 h-4 ml-1.5" />
              إضافة مبلغ للصندوق
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md" style={{ background: "rgba(5,9,31,0.97)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "1rem" }}>
            <DialogHeader>
              <DialogTitle className="text-white text-right">إضافة إلى صندوق الطوارئ</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-2">
              <p className="text-sm text-white/55">الرصيد الحالي: <strong className="text-emerald-400 font-data">{CURRENT_FUND.toLocaleString("ar-SA")} ر.س</strong></p>
              <Input
                type="number"
                placeholder="أدخل المبلغ (ر.س)"
                value={addAmount}
                onChange={e => setAddAmount(e.target.value)}
                className="bg-white/5 border-white/10 text-white placeholder:text-white/30 text-left"
              />
              <div className="grid grid-cols-3 gap-2">
                {[500, 1000, 2000].map(a => (
                  <Button key={a} variant="outline" onClick={() => setAddAmount(String(a))}
                    className="border-white/10 text-white/70 hover:bg-white/5 text-sm">
                    {a.toLocaleString("ar-SA")}
                  </Button>
                ))}
              </div>
              <Button className="w-full gradient-btn text-white font-bold rounded-xl" onClick={() => {
                const amt = parseFloat(addAmount);
                if (!amt || amt <= 0) return;
                setAddOpen(false);
                setAddAmount("");
                toast({ title: "تمت الإضافة ✓", description: `تم إضافة ${amt.toLocaleString("ar-SA")} ر.س إلى صندوق الطوارئ` });
              }}>
                تأكيد الإضافة
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* ── Main status + KPIs ── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-fade-up" style={{ animationDelay: "0.05s" }}>
        {[
          { label: "الرصيد الحالي", value: `${CURRENT_FUND.toLocaleString("ar-SA")} ر.س`, icon: Wallet, color: "text-purple-400", bg: "bg-purple-500/12" },
          { label: "المستهدف", value: `${targetAmount.toLocaleString("ar-SA")} ر.س`, icon: Target, color: "text-yellow-400", bg: "bg-yellow-500/12" },
          { label: "الأشهر المغطاة", value: `${Math.floor(CURRENT_FUND / MONTHLY_EXPENSES)} أشهر`, icon: Shield, color: status.color, bg: status.bg },
          { label: "الحالة", value: status.label, icon: status.label === "مكتمل" ? ShieldCheck : AlertTriangle, color: status.color, bg: status.bg },
        ].map(k => (
          <div key={k.label} className="glass-card p-4">
            <div className={`w-8 h-8 rounded-lg ${k.bg} flex items-center justify-center mb-3`}>
              <k.icon className={`w-4 h-4 ${k.color}`} />
            </div>
            <p className="text-xs text-white/40 mb-0.5">{k.label}</p>
            <p className={`text-lg font-data font-bold ${k.color}`}>{k.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* ── Progress + Chart ── */}
        <div className="lg:col-span-2 space-y-5">
          {/* Big Progress Card */}
          <div className="glass-card p-6 animate-fade-up" style={{ animationDelay: "0.1s" }}>
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-base font-bold text-white/90">تقدم صندوق الطوارئ</h2>
              <span className={`badge-income text-xs font-bold px-3 ${status.color.replace("text-", "text-")}`}
                style={{ background: status.bg.replace("bg-", ""), borderColor: status.border.replace("border-", ""), color: "currentColor" }}>
                {progressPct.toFixed(0)}%
              </span>
            </div>

            {/* Big progress bar */}
            <div className="mt-4 mb-2 h-4 bg-white/6 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-1000 relative"
                style={{ width: `${progressPct}%`, background: progressPct >= 100 ? "linear-gradient(90deg, #10B981, #34D399)" : "linear-gradient(90deg, #8B5CF6, #10B981)" }}
              >
                <div className="absolute inset-0 animate-shimmer" />
              </div>
            </div>
            <div className="flex justify-between text-xs text-white/35 mb-5">
              <span className="font-data">{CURRENT_FUND.toLocaleString("ar-SA")} ر.س</span>
              <span className="font-data">{targetAmount.toLocaleString("ar-SA")} ر.س</span>
            </div>

            {/* Target months selector */}
            <div className="glass rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-white/70">الهدف: تغطية مصاريف</span>
                <span className="text-lg font-data font-bold gradient-text">{targetMonths} أشهر</span>
              </div>
              <Slider
                min={3} max={12} step={1}
                value={[targetMonths]}
                onValueChange={([v]) => setTargetMonths(v)}
                className="w-full"
              />
              <div className="flex justify-between text-[10px] text-white/25 mt-1">
                <span>3 أشهر (حد أدنى)</span>
                <span className="text-yellow-400/70">6 أشهر (موصى به)</span>
                <span>سنة</span>
              </div>
            </div>
          </div>

          {/* Projection Chart */}
          <div className="glass-card p-6 animate-fade-up" style={{ animationDelay: "0.15s" }}>
            <h2 className="text-base font-bold text-white/90 mb-1">توقعات النمو</h2>
            <p className="text-xs text-white/40 mb-5">بناءً على مساهمة شهرية {effectiveContrib.toLocaleString("ar-SA")} ر.س</p>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={projectionData} margin={{ top: 5, right: 0, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="ef-fund-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 10 }} axisLine={false} tickLine={false} interval={2} />
                <YAxis tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 10 }} axisLine={false} tickLine={false}
                  tickFormatter={v => `${(v/1000).toFixed(0)}k`} />
                <Tooltip
                  contentStyle={{ background: "rgba(5,9,31,0.92)", border: "1px solid rgba(16,185,129,0.3)", borderRadius: "12px", color: "white" }}
                  formatter={(v: number) => [`${v.toLocaleString("ar-SA")} ر.س`, "الرصيد"]}
                />
                <ReferenceLine y={targetAmount} stroke="rgba(245,158,11,0.5)" strokeDasharray="4 4" label={{ value: "الهدف", fill: "#F59E0B", fontSize: 10 }} />
                <Area type="monotone" dataKey="value" stroke="#10B981" strokeWidth={2.5} fill="url(#ef-fund-grad)" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Risk Scenarios */}
          <div className="glass-card p-6 animate-fade-up" style={{ animationDelay: "0.2s" }}>
            <div className="flex items-center gap-2 mb-5">
              <AlertTriangle className="w-4 h-4 text-yellow-400" />
              <h2 className="text-base font-bold text-white/90">سيناريوهات الطوارئ</h2>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {RISK_SCENARIOS.map(s => {
                const needed = MONTHLY_EXPENSES * s.months;
                const covered = CURRENT_FUND >= needed;
                return (
                  <div key={s.id} className="rounded-xl p-4 border transition-all"
                    style={{ background: "rgba(255,255,255,0.025)", borderColor: covered ? "rgba(16,185,129,0.2)" : "rgba(239,68,68,0.2)" }}>
                    <div className="flex items-start justify-between mb-2">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${s.color}20` }}>
                        <s.icon className="w-4 h-4" style={{ color: s.color }} />
                      </div>
                      <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${covered ? "bg-emerald-500/15 text-emerald-400" : "bg-red-500/15 text-red-400"}`}>
                        {covered ? "مغطى ✓" : "يحتاج دعم"}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-white/85 mb-0.5">{s.label}</p>
                    <p className="text-[11px] text-white/40">{s.months} أشهر · {needed.toLocaleString("ar-SA")} ر.س</p>
                    <p className="text-[10px] text-white/30 mt-1">الاحتمالية: {s.probability}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── Right Panel ── */}
        <div className="space-y-4">
          {/* Contribution Planner */}
          <div className="glass-card p-5 animate-fade-up" style={{ animationDelay: "0.25s" }}>
            <div className="flex items-center gap-2 mb-4">
              <Zap className="w-4 h-4 text-purple-400" />
              <h3 className="text-sm font-bold text-white/90">مخطط المساهمة</h3>
            </div>
            <p className="text-xs text-white/40 mb-3">كم تريد إضافة شهرياً؟</p>
            
            <div className="grid grid-cols-2 gap-2 mb-3">
              {CONTRIBUTION_OPTIONS.map(opt => (
                <button
                  key={opt}
                  onClick={() => { setContribution(opt); setCustomContrib(""); }}
                  className={`py-2.5 rounded-xl text-sm font-data font-bold transition-all border ${contribution === opt && !customContrib ? "border-purple-500/50 bg-purple-500/15 text-purple-300" : "border-white/8 bg-white/3 text-white/60 hover:border-white/15"}`}
                >
                  {opt.toLocaleString("ar-SA")}
                </button>
              ))}
            </div>
            
            <div className="flex items-center gap-2">
              <Input
                type="number"
                placeholder="مبلغ مخصص..."
                value={customContrib}
                onChange={e => setCustomContrib(e.target.value)}
                className="flex-1 h-9 text-sm bg-white/5 border-white/10 text-white placeholder:text-white/25 text-left"
              />
              <span className="text-xs text-white/30 flex-shrink-0">ر.س</span>
            </div>

            <div className="separator-gradient my-4" />

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-white/50">المبلغ المتبقي</span>
                <span className="font-data font-semibold text-white/85">{remaining.toLocaleString("ar-SA")} ر.س</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/50">وقت الاكتمال</span>
                <span className={`font-data font-bold ${monthsToGoal <= 6 ? "text-emerald-400" : "text-yellow-400"}`}>
                  {monthsToGoal < 999 ? `${monthsToGoal} شهر` : "—"}
                </span>
              </div>
            </div>

            <Button className="w-full mt-4 gradient-btn text-white text-sm font-semibold rounded-xl h-10" onClick={() => toast({ title: "تم ضبط الخطة", description: `ستساهم ${effectiveContrib.toLocaleString("ar-SA")} ر.س شهرياً` })}>
              <TrendingUp className="w-3.5 h-3.5 ml-1.5" />
              اعتمد الخطة
            </Button>
          </div>

          {/* AI Tips */}
          <div className="glass-card p-5 animate-fade-up" style={{ animationDelay: "0.3s" }}>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 rounded-lg bg-purple-500/20 flex items-center justify-center">
                <span className="text-xs font-black text-purple-400">و</span>
              </div>
              <h3 className="text-sm font-bold text-white/90">توصية وعي AI</h3>
            </div>
            <div className="text-xs text-white/55 space-y-2 leading-relaxed">
              <p>رصيدك الحالي يغطي <strong className="text-white/80">{Math.floor(CURRENT_FUND / MONTHLY_EXPENSES)} أشهر</strong> من مصاريفك. الخبراء الماليون يوصون بـ 6 أشهر على الأقل.</p>
              <p>بمساهمة <strong className="text-purple-300">{effectiveContrib.toLocaleString("ar-SA")} ر.س</strong> شهرياً ستصل للهدف خلال <strong className="text-emerald-400">{monthsToGoal < 999 ? `${monthsToGoal} شهر` : "—"}</strong>.</p>
              <p>استثمر الفائض بعد اكتمال الصندوق في محفظة متنوعة منخفضة المخاطر.</p>
            </div>
          </div>

          {/* Best Practices */}
          <div className="glass-card p-5 animate-fade-up" style={{ animationDelay: "0.35s" }}>
            <div className="flex items-center gap-2 mb-3">
              <Info className="w-4 h-4 text-blue-400" />
              <h3 className="text-sm font-bold text-white/90">أفضل الممارسات</h3>
            </div>
            <div className="space-y-2">
              {[
                "احتفظ بالصندوق في حساب توفير منفصل",
                "لا تستخدمه إلا في حالات الطوارئ الحقيقية",
                "أعد بناءه فور استخدامه",
                "راجع المبلغ المستهدف سنوياً مع تغير مصاريفك",
              ].map((tip, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span className="text-emerald-400 text-xs mt-0.5 flex-shrink-0">✓</span>
                  <span className="text-xs text-white/50">{tip}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
