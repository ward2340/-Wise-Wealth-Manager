import { AlertTriangle, Activity, TrendingDown, Target, BrainCircuit, ShieldAlert, ArrowDown, Info } from "lucide-react";
import { useEffect, useState } from "react";

export default function AlertPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const healthScore = 72;
  const circumference = 2 * Math.PI * 120;
  const strokeDashoffset = mounted ? circumference * (1 - healthScore / 100) : circumference;

  const MiniGauge = ({ label, percentage, status }: { label: string, percentage: number, status: 'low' | 'medium' | 'high' }) => {
    const circ = 2 * Math.PI * 30;
    const offset = mounted ? circ * (1 - percentage / 100) : circ;
    const color = status === 'low' ? '#059669' : status === 'medium' ? '#F59E0B' : '#EF4444';
    
    return (
      <div className="glass-card p-4 flex flex-col items-center justify-center gap-3">
        <div className="relative w-20 h-20">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 80 80">
            <circle cx="40" cy="40" r="30" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="6" />
            <circle 
              cx="40" cy="40" r="30" fill="none" stroke={color} strokeWidth="6" strokeLinecap="round"
              strokeDasharray={circ} strokeDashoffset={offset}
              className="transition-all duration-1000 ease-out"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center font-bold text-lg">{percentage}%</div>
        </div>
        <div className="text-sm font-medium text-center">{label}</div>
      </div>
    );
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 rounded-xl bg-orange-500/20 flex items-center justify-center border border-orange-500/50 glow-gold">
          <AlertTriangle className="w-6 h-6 text-orange-500" />
        </div>
        <div>
          <h1 className="text-3xl font-black">نظام الإنذار المالي</h1>
          <p className="text-muted-foreground mt-1">توقع الأزمات قبل وقوعها بالذكاء الاصطناعي</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Health Score */}
        <div className="glass-card p-8 lg:col-span-1 flex flex-col items-center justify-center relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary/20 rounded-full blur-3xl -z-10"></div>
          
          <h3 className="text-lg font-bold mb-8 w-full text-center">الصحة المالية العامة</h3>
          
          <div className="relative w-64 h-64 mb-4">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 280 280">
              <circle cx="140" cy="140" r="120" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="16" />
              <circle 
                cx="140" cy="140" r="120" fill="none" stroke="url(#alert-gauge-grad)" strokeWidth="16" strokeLinecap="round"
                strokeDasharray={circumference} strokeDashoffset={strokeDashoffset}
                className="transition-all duration-1500 ease-out"
              />
              <defs>
                <linearGradient id="alert-gauge-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#7C3AED" />
                  <stop offset="100%" stopColor="#059669" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-6xl font-black gradient-text-purple">{healthScore}</span>
              <span className="text-sm font-bold text-secondary mt-2 bg-secondary/10 px-3 py-1 rounded-full border border-secondary/20">مستقر وفي تحسن</span>
            </div>
          </div>
        </div>

        {/* Mini Gauges */}
        <div className="lg:col-span-2 grid grid-cols-3 gap-4">
          <MiniGauge label="مخاطر الإنفاق" percentage={35} status="low" />
          <MiniGauge label="مخاطر السيولة" percentage={58} status="medium" />
          <MiniGauge label="مخاطر الادخار" percentage={22} status="low" />
          
          <div className="col-span-3 glass-card p-6 mt-4">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <BrainCircuit className="w-5 h-5 text-primary" />
              التوقعات المستقبلية (الجدول الزمني)
            </h3>
            
            <div className="space-y-6 relative before:absolute before:inset-0 before:ml-4 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
              
              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-8 h-8 rounded-full border-2 border-red-500 bg-[#04030a] shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-[0_0_15px_rgba(239,68,68,0.4)] z-10">
                  <ShieldAlert className="w-4 h-4 text-red-500" />
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2rem)] glass-card p-4 border-red-500/30">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold text-red-400 bg-red-400/10 px-2 py-1 rounded">تحذير</span>
                    <span className="text-xs text-muted-foreground">الأسبوع القادم</span>
                  </div>
                  <p className="font-bold text-sm">إنفاق مرتفع متوقع في نهاية الأسبوع</p>
                </div>
              </div>

              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-8 h-8 rounded-full border-2 border-orange-500 bg-[#04030a] shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-[0_0_15px_rgba(245,158,11,0.4)] z-10">
                  <AlertTriangle className="w-4 h-4 text-orange-500" />
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2rem)] glass-card p-4 border-orange-500/30">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold text-orange-400 bg-orange-400/10 px-2 py-1 rounded">تنبيه</span>
                    <span className="text-xs text-muted-foreground">الشهر القادم</span>
                  </div>
                  <p className="font-bold text-sm">قد تتجاوز ميزانية الطعام بنسبة 15%</p>
                </div>
              </div>

              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-8 h-8 rounded-full border-2 border-blue-500 bg-[#04030a] shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                  <Info className="w-4 h-4 text-blue-500" />
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2rem)] glass-card p-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold text-blue-400 bg-blue-400/10 px-2 py-1 rounded">معلومة</span>
                    <span className="text-xs text-muted-foreground">بعد 3 أشهر</span>
                  </div>
                  <p className="font-bold text-sm">موعد تجديد التأمين — 1,200 ر.س</p>
                </div>
              </div>

              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-8 h-8 rounded-full border-2 border-green-500 bg-[#04030a] shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-[0_0_15px_rgba(5,150,105,0.4)] z-10">
                  <TrendingDown className="w-4 h-4 text-green-500" />
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2rem)] glass-card p-4 border-green-500/30">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold text-green-400 bg-green-400/10 px-2 py-1 rounded">فرصة</span>
                    <span className="text-xs text-muted-foreground">بعد 6 أشهر</span>
                  </div>
                  <p className="font-bold text-sm">فرصة استثمارية بناءً على نمو مدخراتك الحالي</p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>

      <div className="glass-card p-6 border-primary/30 glow-purple relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10"></div>
        <h3 className="text-lg font-bold mb-4 flex items-center gap-2"><BrainCircuit className="w-5 h-5 text-primary" /> توصيات وعي الفورية</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-[#04030a] border border-white/10 rounded-xl p-4 flex gap-3 items-start">
            <div className="p-2 bg-primary/20 rounded-lg text-primary shrink-0"><ArrowDown className="w-4 h-4" /></div>
            <div>
              <p className="font-bold text-sm mb-1">قلل مصاريف القهوة</p>
              <p className="text-xs text-muted-foreground">يمكنك توفير 200 ريال هذا الأسبوع بتخفيض طلبات القهوة الخارجية.</p>
            </div>
          </div>
          <div className="bg-[#04030a] border border-white/10 rounded-xl p-4 flex gap-3 items-start">
            <div className="p-2 bg-secondary/20 rounded-lg text-secondary shrink-0"><Target className="w-4 h-4" /></div>
            <div>
              <p className="font-bold text-sm mb-1">تجميد ميزانية التسوق</p>
              <p className="text-xs text-muted-foreground">اقتربت من الحد الأقصى للتسوق. ننصح بعدم الشراء حتى بداية الشهر.</p>
            </div>
          </div>
          <div className="bg-[#04030a] border border-white/10 rounded-xl p-4 flex gap-3 items-start">
            <div className="p-2 bg-orange-500/20 rounded-lg text-orange-500 shrink-0"><Activity className="w-4 h-4" /></div>
            <div>
              <p className="font-bold text-sm mb-1">حرك أموالك الراكدة</p>
              <p className="text-xs text-muted-foreground">يوجد 5,000 ريال في حسابك الجاري دون عوائد. فكر في وديعة قصيرة.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
