import React, { useEffect, useState } from "react";
import { ShieldAlert, AlertTriangle, Info, ShieldCheck, Zap, ArrowLeft, TrendingUp } from "lucide-react";
import { useLocation } from "wouter";

export default function Alert() {
  const [, setLocation] = useLocation();
  const [score, setScore] = useState(0);
  const targetScore = 72;

  useEffect(() => {
    let start = 0;
    const duration = 1500;
    const startTime = performance.now();

    const animate = (time: number) => {
      const elapsed = time - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutQuart
      const ease = 1 - Math.pow(1 - progress, 4);
      setScore(Math.floor(ease * targetScore));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
  }, []);

  const circumference = 502.6; // 2 * Math.PI * 80
  const arcLength = (240 / 360) * circumference;
  const currentOffset = arcLength - ((score / 100) * arcLength);

  return (
    <div className="min-h-[100dvh] pb-24 pt-6 px-4 md:px-8 max-w-7xl mx-auto flex flex-col gap-8">
      
      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
          <ShieldAlert className="w-6 h-6 text-red-400" /> نظام الإنذار المالي
        </h1>
        <p className="text-sm text-white/50">رادار مالي ذكي يتنبأ بالمخاطر قبل وقوعها</p>
      </div>

      {/* TOP ROW */}
      <div className="flex flex-col lg:flex-row gap-6">
        {/* MAIN HEALTH SCORE */}
        <div className="lg:w-2/5 glass-card p-8 flex flex-col items-center justify-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-purple-500/10 rounded-full blur-[80px] pointer-events-none"></div>
          
          <div className="relative w-[220px] h-[220px]">
            <svg viewBox="0 0 200 200" className="w-full h-full transform rotate-[150deg]">
              {/* Background Arc */}
              <circle 
                cx="100" cy="100" r="80" 
                stroke="rgba(255,255,255,0.05)" 
                strokeWidth="16" 
                fill="none" 
                strokeDasharray={`${arcLength} ${circumference}`}
                strokeLinecap="round"
              />
              {/* Foreground Progress Arc */}
              <circle 
                cx="100" cy="100" r="80" 
                stroke="url(#health-grad)" 
                strokeWidth="16" 
                fill="none" 
                strokeDasharray={`${arcLength} ${circumference}`}
                strokeDashoffset={currentOffset}
                strokeLinecap="round"
                className="transition-all duration-[50ms] ease-linear"
              />
              <defs>
                <linearGradient id="health-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#8B5CF6" />
                  <stop offset="100%" stopColor="#10B981" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center pt-8 pointer-events-none">
              <span className="text-5xl font-data font-bold gradient-text">{score}</span>
              <span className="text-xs text-white/30 mt-1">من 100</span>
            </div>
          </div>
          <p className="text-sm font-bold text-white/80 mt-2">درجة صحتك المالية</p>
        </div>

        {/* 3 RISK GAUGES */}
        <div className="lg:w-3/5 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <RiskGauge title="مخاطر الإنفاق" percent={35} status="منخفضة" color="#10B981" />
          <RiskGauge title="مخاطر السيولة" percent={58} status="متوسطة" color="#F59E0B" />
          <RiskGauge title="مخاطر الادخار" percent={22} status="منخفضة" color="#10B981" />
        </div>
      </div>

      {/* AI PREDICTION TIMELINE */}
      <div className="glass-card p-6 md:p-8">
        <h2 className="text-lg font-bold text-white/90 mb-8 flex items-center gap-2">
          <Zap className="w-5 h-5 text-purple-400" /> توقعات الذكاء الاصطناعي
        </h2>
        
        <div className="relative border-r border-white/10 pr-6 ml-4 space-y-8">
          
          <div className="relative">
            <div className="absolute w-3 h-3 bg-red-500 rounded-full -right-[29px] top-1.5 shadow-[0_0_10px_rgba(239,68,68,0.6)]"></div>
            <div className="flex flex-col md:flex-row md:items-center gap-2 mb-1">
              <span className="text-xs font-bold text-white/50">الأسبوع القادم</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-red-500/20 text-red-400 w-fit">تحذير</span>
            </div>
            <h3 className="text-base font-bold text-white/90">إنفاق مرتفع متوقع في نهاية الأسبوع</h3>
            <p className="text-sm text-white/50 mt-1">بناءً على نمطك السابق، من المتوقع أن تنفق 30% أكثر من المعتاد. يرجى توخي الحذر لتجنب كسر الميزانية.</p>
          </div>

          <div className="relative">
            <div className="absolute w-3 h-3 bg-yellow-500 rounded-full -right-[29px] top-1.5 shadow-[0_0_10px_rgba(245,158,11,0.6)]"></div>
            <div className="flex flex-col md:flex-row md:items-center gap-2 mb-1">
              <span className="text-xs font-bold text-white/50">الشهر القادم</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-yellow-500/20 text-yellow-400 w-fit">تنبيه</span>
            </div>
            <h3 className="text-base font-bold text-white/90">قد تتجاوز ميزانية الطعام بنسبة 15%</h3>
            <p className="text-sm text-white/50 mt-1">معدل استهلاكك الحالي للمطاعم أسرع من المخطط. حاول الاعتماد على الطبخ المنزلي لتعويض الفارق.</p>
          </div>

          <div className="relative">
            <div className="absolute w-3 h-3 bg-blue-500 rounded-full -right-[29px] top-1.5 shadow-[0_0_10px_rgba(59,130,246,0.6)]"></div>
            <div className="flex flex-col md:flex-row md:items-center gap-2 mb-1">
              <span className="text-xs font-bold text-white/50">3 أشهر</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-blue-500/20 text-blue-400 w-fit">معلومة</span>
            </div>
            <h3 className="text-base font-bold text-white/90">موعد تجديد التأمين — 1,200 ر.س</h3>
            <p className="text-sm text-white/50 mt-1">تجهيز المبلغ من الآن عبر ادخار 400 ر.س شهرياً سيمنع أي ضغط مالي وقت التجديد.</p>
          </div>

          <div className="relative">
            <div className="absolute w-3 h-3 bg-emerald-500 rounded-full -right-[29px] top-1.5 shadow-[0_0_10px_rgba(16,185,129,0.6)]"></div>
            <div className="flex flex-col md:flex-row md:items-center gap-2 mb-1">
              <span className="text-xs font-bold text-white/50">6 أشهر</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 w-fit">فرصة</span>
            </div>
            <h3 className="text-base font-bold text-white/90">فرصة استثمارية بناءً على فائض مدخراتك</h3>
            <p className="text-sm text-white/50 mt-1">عند الاستمرار بنفس معدل الادخار، سيكون لديك سيولة فائضة تكفي لبدء محفظة أسهم متنوعة.</p>
          </div>

        </div>
      </div>

      {/* RECOMMENDATIONS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="glass-card p-5 hover:-translate-y-1 transition-transform cursor-pointer group" onClick={() => setLocation("/budget")}>
          <div className="w-10 h-10 rounded-lg bg-orange-500/20 text-orange-400 flex items-center justify-center mb-4">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white/90 mb-2">خفّض الإنفاق الاختياري</h3>
          <p className="text-xs text-white/50 mb-4">حدد سقف أسبوعي 300 ر.س لتجنب العجز المالي هذا الشهر.</p>
          <button className="text-xs font-bold text-white bg-white/10 group-hover:bg-white/20 w-full py-2 rounded-lg transition-colors flex items-center justify-center gap-2">
            تطبيق الحد <ArrowLeft className="w-3 h-3" />
          </button>
        </div>

        <div className="glass-card p-5 hover:-translate-y-1 transition-transform cursor-pointer group" onClick={() => setLocation("/goals")}>
          <div className="w-10 h-10 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-4">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white/90 mb-2">زد صندوق الطوارئ</h3>
          <p className="text-xs text-white/50 mb-4">أضف 500 ر.س هذا الشهر لرفع نسبة الأمان من المخاطر المفاجئة.</p>
          <button className="text-xs font-bold text-white bg-white/10 group-hover:bg-white/20 w-full py-2 rounded-lg transition-colors flex items-center justify-center gap-2">
            إنشاء تحويل <ArrowLeft className="w-3 h-3" />
          </button>
        </div>

        <div className="glass-card p-5 hover:-translate-y-1 transition-transform cursor-pointer group" onClick={() => setLocation("/investments")}>
          <div className="w-10 h-10 rounded-lg bg-purple-500/20 text-purple-400 flex items-center justify-center mb-4">
            <TrendingUp className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white/90 mb-2">استغل الفائض الحالي</h3>
          <p className="text-xs text-white/50 mb-4">استثمر 2,000 ر.س الآن لتسريع الوصول لأهدافك المالية.</p>
          <button className="text-xs font-bold text-white bg-white/10 group-hover:bg-white/20 w-full py-2 rounded-lg transition-colors flex items-center justify-center gap-2">
            فتح المحاكي <ArrowLeft className="w-3 h-3" />
          </button>
        </div>
      </div>

    </div>
  );
}

function RiskGauge({ title, percent, status, color }: { title: string, percent: number, status: string, color: string }) {
  const [animatedPercent, setAnimatedPercent] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1500;
    const startTime = performance.now();

    const animate = (time: number) => {
      const elapsed = time - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 4);
      setAnimatedPercent(Math.floor(ease * percent));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
  }, [percent]);

  const r = 40;
  const c = 2 * Math.PI * r;
  const arcLength = (240 / 360) * c;
  const offset = arcLength - ((animatedPercent / 100) * arcLength);

  return (
    <div className="glass-card p-4 flex flex-col items-center justify-center">
      <div className="relative w-[120px] h-[120px]">
        <svg viewBox="0 0 100 100" className="w-full h-full transform rotate-[150deg]">
          <circle cx="50" cy="50" r="40" stroke="rgba(255,255,255,0.05)" strokeWidth="8" fill="none" strokeDasharray={`${arcLength} ${c}`} strokeLinecap="round" />
          <circle cx="50" cy="50" r="40" stroke={color} strokeWidth="8" fill="none" strokeDasharray={`${arcLength} ${c}`} strokeDashoffset={offset} strokeLinecap="round" className="transition-all duration-[50ms] ease-linear" />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center pt-4 pointer-events-none">
          <span className="text-xl font-data font-bold text-white">{animatedPercent}%</span>
        </div>
      </div>
      <p className="text-sm font-bold text-white/80 mt-[-10px] mb-1">{title}</p>
      <span className="text-[10px] px-2 py-0.5 rounded-full" style={{ backgroundColor: `${color}33`, color: color }}>
        {status}
      </span>
    </div>
  );
}