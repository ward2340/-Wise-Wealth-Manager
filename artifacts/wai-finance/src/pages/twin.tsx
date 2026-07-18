import { Sparkles, Home, Heart, Baby, GraduationCap, Briefcase, Globe, Sunrise, Shield } from "lucide-react";
import { useState, useMemo, useEffect } from "react";
import { Slider } from "@/components/ui/slider";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Button } from "@/components/ui/button";

export default function TwinPage() {
  const [year, setYear] = useState([2030]);
  const [activeEvents, setActiveEvents] = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const baseWealth = 50000;
  const currentYear = 2026;

  const events = [
    { id: "home", label: "شراء منزل", icon: Home, cost: -200000, yearMod: 2 },
    { id: "marriage", label: "الزواج", icon: Heart, cost: -50000, yearMod: 1 },
    { id: "baby", label: "طفل أول", icon: Baby, cost: -24000, yearMod: 3 },
    { id: "edu", label: "تعليم", icon: GraduationCap, cost: -80000, yearMod: 4 },
    { id: "business", label: "مشروع", icon: Briefcase, cost: -100000, returnMod: 0.05, yearMod: 2 },
    { id: "travel", label: "سفر", icon: Globe, cost: -50000, yearMod: 1 },
    { id: "retire", label: "تقاعد مبكر", icon: Sunrise, cost: 0, returnMod: -0.02, yearMod: 10 },
    { id: "health", label: "طوارئ", icon: Shield, cost: -100000, yearMod: 5 }
  ];

  // Calculate projections
  const projections = useMemo(() => {
    let data = [];
    let safeWealth = baseWealth;
    let smartWealth = baseWealth;
    let boldWealth = baseWealth;

    for (let y = currentYear; y <= 2045; y++) {
      // Annual savings
      safeWealth += 20000;
      smartWealth += 20000;
      boldWealth += 20000;

      // Apply events occurring this year
      events.forEach(ev => {
        if (activeEvents.includes(ev.id) && currentYear + ev.yearMod === y) {
          safeWealth += ev.cost;
          smartWealth += ev.cost;
          boldWealth += ev.cost;
        }
      });

      // Annual returns
      let smartReturn = 0.08;
      let boldReturn = 0.14;

      events.forEach(ev => {
        if (activeEvents.includes(ev.id) && ev.returnMod && y >= currentYear + ev.yearMod) {
          smartReturn += ev.returnMod;
          boldReturn += ev.returnMod;
        }
      });

      safeWealth = safeWealth * 1.04; // 4% return
      smartWealth = smartWealth * (1 + smartReturn);
      boldWealth = boldWealth * (1 + boldReturn);

      data.push({
        name: y.toString(),
        safe: Math.max(0, Math.round(safeWealth)),
        smart: Math.max(0, Math.round(smartWealth)),
        bold: Math.max(0, Math.round(boldWealth)),
      });
    }
    return data;
  }, [activeEvents]);

  const targetData = projections.find(p => p.name === year[0].toString()) || projections[0];

  const toggleEvent = (id: string) => {
    setActiveEvents(prev => prev.includes(id) ? prev.filter(e => e !== id) : [...prev, id]);
  };

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      <div className="text-center space-y-4 pt-4">
        <h1 className="text-4xl font-black gradient-text-purple tracking-tight">التوأم المالي الرقمي</h1>
        <p className="text-muted-foreground text-lg">استشرف مستقبلك المالي بالذكاء الاصطناعي وجرب سيناريوهات الحياة</p>
      </div>

      {/* Twin Orb */}
      <div className="flex justify-center my-12 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="relative w-64 h-64">
          <svg className="w-full h-full absolute inset-0" viewBox="0 0 200 200">
            {/* Outer ring */}
            <circle 
              cx="100" cy="100" r="90" fill="none" stroke="hsl(263, 83%, 58%)" strokeWidth="2" strokeDasharray="10 15"
              style={{ animation: 'spin-slow 20s linear infinite', transformOrigin: 'center' }}
            />
            {/* Points arc on outer */}
            <circle 
              cx="100" cy="100" r="90" fill="none" stroke="hsl(38, 92%, 50%)" strokeWidth="4" strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 90}`} strokeDashoffset={`${2 * Math.PI * 90 * 0.25}`}
              className="glow-gold drop-shadow-xl"
            />
            {/* Middle ring */}
            <circle 
              cx="100" cy="100" r="75" fill="none" stroke="hsl(161, 93%, 30%)" strokeWidth="1"
              style={{ animation: 'spin-medium-reverse 15s linear infinite', transformOrigin: 'center' }}
            />
            <circle 
              cx="100" cy="100" r="75" fill="none" stroke="hsl(161, 93%, 30%)" strokeWidth="6" strokeLinecap="round"
              strokeDasharray="40 200"
              style={{ animation: 'spin-medium-reverse 15s linear infinite', transformOrigin: 'center' }}
            />
            {/* Inner ring */}
            <circle 
              cx="100" cy="100" r="60" fill="none" stroke="hsl(38, 92%, 50%)" strokeWidth="3" strokeDasharray="5 5"
              style={{ animation: 'spin-fast 8s linear infinite', transformOrigin: 'center' }}
            />
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center rounded-full m-12 bg-gradient-to-br from-[#04030a] to-primary/20 border border-primary/30 glow-purple shadow-[inset_0_0_20px_rgba(124,58,237,0.5)] z-10">
            <span className="text-3xl font-black">{targetData.smart >= 1000000 ? (targetData.smart/1000000).toFixed(1) + 'M' : Math.round(targetData.smart/1000) + 'K'}</span>
            <span className="text-[10px] text-muted-foreground font-bold mt-1 uppercase tracking-wider">صافي الثروة {year[0]}</span>
          </div>
        </div>
      </div>

      {/* Time Machine Slider */}
      <div className="glass-card p-8 max-w-3xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <span className="text-muted-foreground font-bold">الآن (2026)</span>
          <span className="text-3xl font-black text-primary glow-purple bg-primary/10 px-6 py-2 rounded-xl border border-primary/30">
            {year[0]}
          </span>
          <span className="text-muted-foreground font-bold">المستقبل (2045)</span>
        </div>
        <Slider 
          defaultValue={[2030]} 
          min={2026} 
          max={2045} 
          step={1}
          value={year}
          onValueChange={setYear}
          className="[&>span:first-child]:bg-white/20 [&_[role=slider]]:bg-primary [&_[role=slider]]:border-primary [&_[role=slider]]:w-6 [&_[role=slider]]:h-6 glow-purple"
        />
      </div>

      {/* Life Events Grid */}
      <div>
        <h3 className="text-xl font-bold mb-6 text-center">أحداث الحياة (محاكاة السيناريوهات)</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {events.map(ev => {
            const isActive = activeEvents.includes(ev.id);
            return (
              <button
                key={ev.id}
                onClick={() => toggleEvent(ev.id)}
                className={`glass-card p-4 flex flex-col items-center gap-3 transition-all duration-300 ${
                  isActive ? 'border-primary bg-primary/20 glow-purple translate-y-[-4px]' : 'hover:bg-white/5 grayscale-[0.5]'
                }`}
              >
                <ev.icon className={`w-8 h-8 ${isActive ? 'text-primary' : 'text-muted-foreground'}`} />
                <span className={`font-bold ${isActive ? 'text-white' : 'text-muted-foreground'}`}>{ev.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Parallel Paths */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 border-blue-500/20 hover:border-blue-500/50 transition-colors">
          <h3 className="text-lg font-bold text-blue-400 mb-2">الحياة الآمنة</h3>
          <p className="text-xs text-muted-foreground mb-6">نمو متحفظ (4% سنوياً)</p>
          <div className="text-2xl font-black mb-6">{targetData.safe.toLocaleString('ar-SA')} ﷼</div>
          <div className="h-32 w-full" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={projections.filter(p => parseInt(p.name) <= year[0])}>
                <defs>
                  <linearGradient id="twin-safe-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <Area type="monotone" dataKey="safe" stroke="#3B82F6" strokeWidth={2} fill="url(#twin-safe-grad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-6 border-primary bg-primary/5 glow-purple transform md:scale-105 z-10">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap glow-purple">المسار الموصى به</div>
          <h3 className="text-lg font-bold text-primary mb-2">الحياة الذكية</h3>
          <p className="text-xs text-muted-foreground mb-6">نمو متوازن (8% سنوياً)</p>
          <div className="text-3xl font-black mb-6 gradient-text-purple">{targetData.smart.toLocaleString('ar-SA')} ﷼</div>
          <div className="h-32 w-full" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={projections.filter(p => parseInt(p.name) <= year[0])}>
                <defs>
                  <linearGradient id="twin-smart-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#7C3AED" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <Area type="monotone" dataKey="smart" stroke="#7C3AED" strokeWidth={3} fill="url(#twin-smart-grad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-6 border-gold/20 hover:border-gold/50 transition-colors">
          <h3 className="text-lg font-bold text-gold mb-2">الحياة الجريئة</h3>
          <p className="text-xs text-muted-foreground mb-6">نمو جريء (14% سنوياً)</p>
          <div className="text-2xl font-black mb-6">{targetData.bold.toLocaleString('ar-SA')} ﷼</div>
          <div className="h-32 w-full" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={projections.filter(p => parseInt(p.name) <= year[0])}>
                <defs>
                  <linearGradient id="twin-bold-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#F59E0B" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <Area type="monotone" dataKey="bold" stroke="#F59E0B" strokeWidth={2} fill="url(#twin-bold-grad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* AI Narrative */}
      <div className="glass-card p-8 border-primary/30 relative overflow-hidden bg-gradient-to-l from-primary/10 to-[#04030a]">
        <Sparkles className="absolute top-4 left-4 w-12 h-12 text-primary/20" />
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center glow-purple z-10">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-primary z-10">التوأم يتحدث...</span>
        </div>
        <p className="text-lg leading-relaxed md:w-4/5 text-white z-10 relative">
          "في مسار الحياة الذكية، ستصل ثروتك إلى <span className="font-black gradient-text-purple">{targetData.smart.toLocaleString('ar-SA')} ريال</span> بحلول عام <span className="font-black">{year[0]}</span>. 
          {activeEvents.length > 0 ? " قراراتك بتفعيل الأحداث المختارة ستؤثر على مسارك، ولكن الالتزام بالادخار الذكي سيحمي مستقبلك." : " أضف بعض أحداث الحياة لرؤية تأثيرها على مستقبلك."}"
        </p>
        <div className="mt-8 flex gap-4 z-10 relative">
          <Button className="bg-primary hover:bg-primary/90 text-white font-bold h-12 px-8 glow-purple">
            ابدأ هذا المسار
          </Button>
          <Button variant="outline" className="border-white/20 hover:bg-white/10 font-bold h-12 px-8 text-white">
            شارك التوأم
          </Button>
        </div>
      </div>
    </div>
  );
}
