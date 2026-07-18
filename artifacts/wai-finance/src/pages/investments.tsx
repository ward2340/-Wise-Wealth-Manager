import React, { useState, useMemo } from "react";
import { AreaChart, Area, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { TrendingUp, PieChart as PieChartIcon, Calculator, ChevronUp } from "lucide-react";
import { useSimulateInvestment } from "@workspace/api-client-react";

export default function Investments() {
  const [initialAmount, setInitialAmount] = useState(10000);
  const [monthlyContribution, setMonthlyContribution] = useState(1000);
  const [annualReturn, setAnnualReturn] = useState(8);
  const [years, setYears] = useState(10);

  const { mutate: simulateAPI } = useSimulateInvestment();

  // Local calculation for immediate feedback
  const simulationData = useMemo(() => {
    const data = [];
    const r = annualReturn / 100;
    let currentBalance = initialAmount;
    let totalInvested = initialAmount;

    for (let i = 0; i <= years; i++) {
      if (i > 0) {
        // Compound interest for the year + 12 monthly contributions compounded
        currentBalance = currentBalance * (1 + r) + monthlyContribution * 12 * (1 + r/2); 
        totalInvested += monthlyContribution * 12;
      }
      data.push({
        year: `سنة ${i}`,
        رصيد: Math.round(currentBalance),
        مستثمر: totalInvested,
        أرباح: Math.round(currentBalance - totalInvested)
      });
    }
    return data;
  }, [initialAmount, monthlyContribution, annualReturn, years]);

  const finalResult = simulationData[simulationData.length - 1];

  const pieData = [
    { name: "أسهم", value: 52, color: "#8B5CF6" },
    { name: "صناديق", value: 33, color: "#10B981" },
    { name: "ذهب", value: 15, color: "#F59E0B" }
  ];

  const sparkData1 = [{ v: 400 }, { v: 430 }, { v: 420 }, { v: 460 }, { v: 450 }];
  const sparkData2 = [{ v: 250 }, { v: 260 }, { v: 270 }, { v: 265 }, { v: 285 }];
  const sparkData3 = [{ v: 110 }, { v: 115 }, { v: 118 }, { v: 120 }, { v: 122 }];

  return (
    <div className="min-h-[100dvh] pb-24 pt-6 px-4 md:px-8 max-w-7xl mx-auto flex flex-col gap-8">
      
      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
          <TrendingUp className="w-6 h-6 text-purple-400" /> المحفظة الاستثمارية
        </h1>
        <p className="text-sm text-white/50">نظرة عامة ومحاكاة لمستقبل ثروتك</p>
      </div>

      {/* TOP SECTION - Portfolio Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="glass-card p-5 animate-fade-up">
            <p className="text-sm font-semibold text-white/40 uppercase tracking-widest mb-1">محفظة الأسهم</p>
            <p className="text-3xl font-data font-bold gradient-text-purple">45,000</p>
            <div className="flex items-center gap-1 mt-1 mb-4 text-emerald-400 text-xs font-data">
              <ChevronUp className="w-3 h-3" /> +8.3% هذا العام
            </div>
            <div className="h-12 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={sparkData1}>
                  <defs>
                    <linearGradient id="inv-stocks-grad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <Area type="monotone" dataKey="v" stroke="#8B5CF6" strokeWidth={2} fillOpacity={1} fill="url(#inv-stocks-grad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
          
          <div className="glass-card p-5 animate-fade-up" style={{animationDelay:"0.1s"}}>
            <p className="text-sm font-semibold text-white/40 uppercase tracking-widest mb-1">الصناديق الاستثمارية</p>
            <p className="text-3xl font-data font-bold gradient-text-emerald">28,500</p>
            <div className="flex items-center gap-1 mt-1 mb-4 text-emerald-400 text-xs font-data">
              <ChevronUp className="w-3 h-3" /> +5.1% هذا العام
            </div>
            <div className="h-12 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={sparkData2}>
                  <defs>
                    <linearGradient id="inv-funds-grad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <Area type="monotone" dataKey="v" stroke="#10B981" strokeWidth={2} fillOpacity={1} fill="url(#inv-funds-grad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="glass-card p-5 animate-fade-up" style={{animationDelay:"0.2s"}}>
            <p className="text-sm font-semibold text-white/40 uppercase tracking-widest mb-1">الذهب والسلع</p>
            <p className="text-3xl font-data font-bold gradient-text-gold">12,200</p>
            <div className="flex items-center gap-1 mt-1 mb-4 text-emerald-400 text-xs font-data">
              <ChevronUp className="w-3 h-3" /> +2.8% هذا العام
            </div>
            <div className="h-12 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={sparkData3}>
                  <defs>
                    <linearGradient id="inv-gold-grad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#F59E0B" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <Area type="monotone" dataKey="v" stroke="#F59E0B" strokeWidth={2} fillOpacity={1} fill="url(#inv-gold-grad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="glass-card p-5 animate-scale-in">
          <p className="text-sm font-semibold text-white/40 uppercase tracking-widest mb-4 flex items-center gap-2">
            <PieChartIcon className="w-4 h-4" /> توزيع المحفظة
          </p>
          <div className="h-40 w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{background:'rgba(5,9,31,0.9)',border:'1px solid rgba(139,92,246,0.3)',borderRadius:'12px',color:'white'}}
                  itemStyle={{color:'white', fontSize:'12px'}}
                  formatter={(val: number) => [`${val}%`]}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="text-center">
                <p className="text-xs text-white/40 uppercase">الإجمالي</p>
                <p className="text-lg font-data font-bold text-white/90">85.7k</p>
              </div>
            </div>
          </div>
          <div className="flex justify-center gap-4 mt-2">
            {pieData.map((d, i) => (
              <div key={i} className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full" style={{backgroundColor: d.color}}></div>
                <span className="text-[10px] text-white/60">{d.name}</span>
                <span className="text-[10px] font-data text-white/90">{d.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* BOTTOM SECTION - Investment Simulator */}
      <div className="glass-card p-6 md:p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none"></div>
        
        <h2 className="text-xl font-bold text-white/90 flex items-center gap-2 mb-8">
          <Calculator className="w-5 h-5 text-emerald-400" /> محاكي الاستثمار
          <span className="text-sm font-normal text-white/40 hidden md:inline-block">- احسب نمو ثروتك بدقة</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Controls */}
          <div className="lg:col-span-4 flex flex-col gap-6 z-10">
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-sm text-white/70">رأس المال الابتدائي</label>
                <span className="text-sm font-data font-bold text-purple-400">{initialAmount.toLocaleString()} ر.س</span>
              </div>
              <input 
                type="range" min="1000" max="500000" step="1000" 
                value={initialAmount} onChange={(e) => setInitialAmount(Number(e.target.value))}
                className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-purple-500"
              />
            </div>
            
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-sm text-white/70">المساهمة الشهرية</label>
                <span className="text-sm font-data font-bold text-emerald-400">{monthlyContribution.toLocaleString()} ر.س</span>
              </div>
              <input 
                type="range" min="0" max="10000" step="100" 
                value={monthlyContribution} onChange={(e) => setMonthlyContribution(Number(e.target.value))}
                className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <label className="text-sm text-white/70">العائد السنوي المتوقع</label>
                <span className="text-sm font-data font-bold text-gold">{annualReturn}%</span>
              </div>
              <input 
                type="range" min="2" max="25" step="1" 
                value={annualReturn} onChange={(e) => setAnnualReturn(Number(e.target.value))}
                className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-amber-500"
              />
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <label className="text-sm text-white/70">مدة الاستثمار</label>
                <span className="text-sm font-data font-bold text-blue-400">{years} سنوات</span>
              </div>
              <input 
                type="range" min="1" max="30" step="1" 
                value={years} onChange={(e) => setYears(Number(e.target.value))}
                className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
            </div>
            <button 
              onClick={() => simulateAPI({ data: { initialAmount, monthlyContribution, annualReturnRate: annualReturn, years, type: 'mixed' } })}
              className="mt-4 w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-sm hover:from-purple-500 hover:to-indigo-500 transition-colors"
            >
              تحقق من المحاكي (API)
            </button>
          </div>

          {/* Results */}
          <div className="lg:col-span-8 flex flex-col gap-6 z-10">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="glass-strong p-4 rounded-xl border border-white/5 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-purple-500/20 blur-2xl"></div>
                <p className="text-xs text-white/40 uppercase mb-1">المبلغ النهائي المتوقع</p>
                <p className="text-3xl font-data font-bold gradient-text">{finalResult.رصيد.toLocaleString()}</p>
                <p className="text-[10px] text-white/30 mt-1">بعد {years} سنوات</p>
              </div>
              <div className="glass-strong p-4 rounded-xl border border-white/5">
                <p className="text-xs text-white/40 uppercase mb-1">إجمالي مساهماتك</p>
                <p className="text-2xl font-data font-bold text-white/90">{finalResult.مستثمر.toLocaleString()}</p>
              </div>
              <div className="glass-strong p-4 rounded-xl border border-white/5">
                <p className="text-xs text-white/40 uppercase mb-1">إجمالي الأرباح</p>
                <p className="text-2xl font-data font-bold text-emerald-400">+{finalResult.أرباح.toLocaleString()}</p>
              </div>
            </div>

            <div className="h-64 w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={simulationData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="inv-sim-grad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="inv-sim-grad-base" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                  <XAxis dataKey="year" stroke="rgba(255,255,255,0.1)" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} />
                  <YAxis stroke="rgba(255,255,255,0.1)" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} tickFormatter={(v)=>`${v/1000}k`} />
                  <Tooltip 
                    contentStyle={{background:'rgba(5,9,31,0.9)',border:'1px solid rgba(139,92,246,0.3)',borderRadius:'12px',color:'white'}}
                    labelStyle={{color:'rgba(255,255,255,0.5)', marginBottom:'4px'}}
                    formatter={(val: number, name: string) => [`${val.toLocaleString()} ر.س`, name]}
                  />
                  <Area type="monotone" dataKey="مستثمر" stackId="1" stroke="#10B981" fill="url(#inv-sim-grad-base)" strokeWidth={2} />
                  <Area type="monotone" dataKey="أرباح" stackId="2" stroke="#8B5CF6" fill="url(#inv-sim-grad)" strokeWidth={3} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}