import React, { useState } from "react";
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { BarChart3, TrendingUp, Calendar, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { useGetSavingsRate, useGetNetWorth, useGetMonthlyTrend } from "@workspace/api-client-react";

export default function Analytics() {
  const [dateRange, setDateRange] = useState("6 أشهر");

  // Hook data 
  const { data: savingsRate } = useGetSavingsRate();
  const { data: netWorth } = useGetNetWorth();
  const { data: monthlyTrend } = useGetMonthlyTrend();

  const ranges = ["هذا الشهر", "3 أشهر", "6 أشهر", "سنة"];

  const trendData = monthlyTrend || [
    { month: 'يناير', income: 12000, expenses: 8500 },
    { month: 'فبراير', income: 12000, expenses: 7200 },
    { month: 'مارس', income: 13500, expenses: 9100 },
    { month: 'أبريل', income: 12000, expenses: 8800 },
    { month: 'مايو', income: 14000, expenses: 7500 },
    { month: 'يونيو', income: 12500, expenses: 7900 },
  ];

  const weeklyData = [
    { day: 'السبت', spent: 450 },
    { day: 'الأحد', spent: 120 },
    { day: 'الاثنين', spent: 85 },
    { day: 'الثلاثاء', spent: 210 },
    { day: 'الأربعاء', spent: 90 },
    { day: 'الخميس', spent: 540 },
    { day: 'الجمعة', spent: 320 },
  ];

  const incomeSources = [
    { name: 'راتب أساسي', value: 12000, color: '#8B5CF6' },
    { name: 'عمل حر', value: 2500, color: '#10B981' },
    { name: 'استثمارات', value: 800, color: '#F59E0B' },
  ];

  const categories = [
    { name: 'طعام', percent: 35, color: 'bg-emerald-500' },
    { name: 'تسوق', percent: 25, color: 'bg-purple-500' },
    { name: 'مواصلات', percent: 20, color: 'bg-blue-500' },
    { name: 'أخرى', percent: 20, color: 'bg-amber-500' },
  ];

  const savingsSpark = savingsRate?.monthlyData?.map(m => ({ v: m.rate })) || [
    { v: 45 }, { v: 52 }, { v: 48 }, { v: 61 }, { v: 55 }, { v: 65 }
  ];

  return (
    <div className="min-h-[100dvh] pb-24 pt-6 px-4 md:px-8 max-w-7xl mx-auto flex flex-col gap-6">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1 flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-purple-400" /> التحليلات المالية
          </h1>
          <p className="text-sm text-white/50">نظرة عميقة على أرقامك</p>
        </div>
        <div className="flex bg-white/5 p-1 rounded-xl border border-white/10 w-fit">
          {ranges.map((r) => (
            <button
              key={r}
              onClick={() => setDateRange(r)}
              className={`px-4 py-1.5 text-xs font-medium rounded-lg transition-all ${dateRange === r ? 'bg-purple-500/20 text-purple-300' : 'text-white/50 hover:text-white/80'}`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* TREND CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="glass-card p-5 animate-fade-up flex flex-col justify-between">
          <div>
            <p className="text-sm font-semibold text-white/40 uppercase tracking-widest mb-1">معدل الادخار الشهري</p>
            <p className="text-3xl font-data font-bold gradient-text-emerald">{savingsRate?.currentRate || 65}%</p>
          </div>
          <div className="h-10 mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={savingsSpark}>
                <defs>
                  <linearGradient id="analytics-savings-spark" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <Area type="monotone" dataKey="v" stroke="#10B981" strokeWidth={2} fill="url(#analytics-savings-spark)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-5 animate-fade-up" style={{ animationDelay: '0.1s' }}>
          <p className="text-sm font-semibold text-white/40 uppercase tracking-widest mb-1">صافي الثروة</p>
          <p className="text-3xl font-data font-bold text-white/90 my-2">{netWorth?.current || "124,500"} <span className="text-base text-white/30">ر.س</span></p>
          <div className={`flex items-center gap-1 text-sm w-fit px-2 py-1 rounded-md ${netWorth && netWorth.growth < 0 ? 'text-red-400 bg-red-500/10' : 'text-emerald-400 bg-emerald-500/10'}`}>
            {netWorth && netWorth.growth < 0 ? <ArrowDownRight className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />} 
            {netWorth?.growth || "+12"}% عن الشهر الماضي
          </div>
        </div>

        <div className="glass-card p-5 animate-fade-up" style={{ animationDelay: '0.2s' }}>
          <p className="text-sm font-semibold text-white/40 uppercase tracking-widest mb-1">التغير في الإنفاق</p>
          <p className="text-3xl font-data font-bold text-white/90 my-2">7,900 <span className="text-base text-white/30">ر.س</span></p>
          <div className="flex items-center gap-1 text-red-400 text-sm bg-red-500/10 w-fit px-2 py-1 rounded-md">
            <ArrowDownRight className="w-4 h-4" /> -5% عن الشهر الماضي
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* MAIN CHART */}
        <div className="lg:col-span-2 glass-card p-6">
          <h2 className="text-base font-bold text-white/90 mb-6 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-purple-400" /> المقارنة الشهرية (دخل ضد منصرف)
          </h2>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="analytics-monthly-inc" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="analytics-monthly-exp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#EF4444" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#EF4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                <XAxis dataKey="month" stroke="rgba(255,255,255,0.1)" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} />
                <YAxis stroke="rgba(255,255,255,0.1)" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} />
                <Tooltip 
                  contentStyle={{background:'rgba(5,9,31,0.9)',border:'1px solid rgba(139,92,246,0.3)',borderRadius:'12px',color:'white'}}
                  itemStyle={{color: 'white'}}
                />
                <Area type="monotone" name="الدخل" dataKey="income" stroke="#10B981" fill="url(#analytics-monthly-inc)" strokeWidth={2} />
                <Area type="monotone" name="المنصرف" dataKey="expenses" stroke="#EF4444" fill="url(#analytics-monthly-exp)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* SIDE COLUMN */}
        <div className="flex flex-col gap-6">
          <div className="glass-card p-6 flex flex-col items-center justify-center relative overflow-hidden">
            <div className="absolute -right-8 -top-8 w-32 h-32 bg-purple-500/20 blur-[50px] rounded-full pointer-events-none"></div>
            <p className="text-sm font-semibold text-white/40 uppercase tracking-widest mb-4 self-start">مؤشر الكفاءة</p>
            <div className="relative w-40 h-40">
              <svg viewBox="0 0 100 100" className="transform -rotate-90 w-full h-full">
                <circle cx="50" cy="50" r="40" stroke="rgba(255,255,255,0.05)" strokeWidth="8" fill="none" />
                <circle cx="50" cy="50" r="40" stroke="url(#savings-grad)" strokeWidth="8" fill="none" strokeDasharray="251.2" strokeDashoffset={251.2 * (1 - (savingsRate?.currentRate || 78) / 100)} strokeLinecap="round" className="transition-all duration-1000 ease-out" />
                <defs>
                  <linearGradient id="savings-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#8B5CF6" />
                    <stop offset="100%" stopColor="#10B981" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-data font-bold text-white">{savingsRate?.currentRate || 78}%</span>
                <span className="text-[10px] text-white/40">ممتاز</span>
              </div>
            </div>
          </div>

          <div className="glass-card p-6 flex-1">
            <p className="text-sm font-semibold text-white/40 uppercase tracking-widest mb-4">التصنيفات (هذا الشهر)</p>
            <div className="flex flex-col gap-4">
              {categories.map((c) => (
                <div key={c.name}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-white/80">{c.name}</span>
                    <span className="text-white/50 font-data">{c.percent}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <div className={`h-full ${c.color} rounded-full`} style={{ width: `${c.percent}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM ROW */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-card p-6">
          <p className="text-sm font-semibold text-white/40 uppercase tracking-widest mb-6">تحليل الإنفاق الأسبوعي</p>
          <div className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                <XAxis dataKey="day" stroke="rgba(255,255,255,0.1)" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} />
                <Tooltip 
                  contentStyle={{background:'rgba(5,9,31,0.9)',border:'1px solid rgba(139,92,246,0.3)',borderRadius:'12px',color:'white'}}
                  cursor={{fill: 'rgba(255,255,255,0.05)'}}
                />
                <Bar dataKey="spent" name="صرف" fill="#F59E0B" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-6">
          <p className="text-sm font-semibold text-white/40 uppercase tracking-widest mb-4">مصادر الدخل</p>
          <div className="h-[200px] w-full flex items-center justify-center relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={incomeSources}
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {incomeSources.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{background:'rgba(5,9,31,0.9)',border:'1px solid rgba(139,92,246,0.3)',borderRadius:'12px',color:'white'}}
                  itemStyle={{color:'white'}}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute flex flex-col gap-2 translate-x-24 md:translate-x-20 pointer-events-none">
              {incomeSources.map(s => (
                <div key={s.name} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-sm" style={{backgroundColor: s.color}}></div>
                  <span className="text-xs text-white/70">{s.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}