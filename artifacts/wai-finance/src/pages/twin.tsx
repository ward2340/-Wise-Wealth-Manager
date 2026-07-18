import { useState, useMemo } from "react";
import { 
  Sparkles, 
  Home, 
  Heart, 
  Baby, 
  GraduationCap, 
  Briefcase, 
  Globe, 
  Palmtree, 
  Shield 
} from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { AreaChart, Area, ResponsiveContainer } from "recharts";
import { Button } from "@/components/ui/button";

export default function TwinPage() {
  const [selectedYear, setSelectedYear] = useState(2035);
  
  const [events, setEvents] = useState({
    home: false,
    marriage: false,
    baby: false,
    master: false,
    business: false,
    travel: false,
    retire: false,
    health: false
  });

  const toggleEvent = (key: keyof typeof events) => {
    setEvents(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const calculateProjection = (rate: number, isSmart = false) => {
    const currentWealth = 25521;
    const currentYear = 2026;
    let wealth = currentWealth;
    let income = 15000 * 12; // Base annual income estimate
    let expenses = 8000 * 12; // Base annual expenses estimate
    
    const data = [{ year: currentYear, wealth }];
    
    for (let year = currentYear + 1; year <= 2045; year++) {
      let annualReturn = wealth * rate;
      
      // Apply events starting at arbitrary years for demo purposes
      if (events.home && year === 2028) wealth -= 300000;
      if (events.marriage && year >= 2027) expenses *= 1.2;
      if (events.baby && year >= 2029) expenses += 24000;
      if (events.master && year === 2027) wealth -= 80000;
      if (events.business) {
        if (year === 2030) wealth -= 150000;
        if (year >= 2033) income *= 1.3;
      }
      if (events.travel && year === 2032) wealth -= 60000;
      if (events.retire && year >= 2040) income *= 0.3; // passive
      if (events.health && year === 2035) wealth -= 120000;
      
      // Basic addition
      const savings = income - expenses;
      wealth += savings > 0 ? savings : 0;
      wealth += annualReturn;
      
      // Prevent negative wealth in chart
      if (wealth < 0) wealth = 0;
      
      data.push({ year, wealth });
    }
    
    return data;
  };

  const safeData = useMemo(() => calculateProjection(0.04), [events]);
  const smartData = useMemo(() => calculateProjection(0.08, true), [events]);
  const boldData = useMemo(() => calculateProjection(0.14), [events]);

  const getValueAtYear = (data: {year: number, wealth: number}[], targetYear: number) => {
    return data.find(d => d.year === targetYear)?.wealth || 0;
  };

  const currentWealth = 25521;
  const targetWealthSmart = getValueAtYear(smartData, selectedYear);
  const growthRateSmart = ((targetWealthSmart - currentWealth) / currentWealth) * 100;

  return (
    <div className="space-y-8 animate-fade-up">
      {/* HEADER */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-black tracking-tight gradient-text">التوأم المالي الرقمي</h1>
        <p className="text-lg text-white/60">استشرف مستقبلك المالي بالذكاء الاصطناعي</p>
        
        <div className="flex flex-wrap justify-center gap-4 mt-6">
          <div className="glass-strong px-6 py-2 rounded-full border border-white/10 flex items-center gap-2">
            <span className="text-sm text-white/50">الثروة الحالية:</span>
            <span className="font-data font-bold text-white">25,521 ر.س</span>
          </div>
          <div className="glass-strong px-6 py-2 rounded-full border border-primary/30 flex items-center gap-2 glow-purple">
            <span className="text-sm text-white/50">الهدف {selectedYear}:</span>
            <span className="font-data font-bold text-primary">{Math.round(targetWealthSmart).toLocaleString()} ر.س</span>
          </div>
          <div className="glass-strong px-6 py-2 rounded-full border border-emerald-500/30 flex items-center gap-2 glow-emerald">
            <span className="text-sm text-white/50">معدل النمو:</span>
            <span className="font-data font-bold text-emerald-400">+{growthRateSmart.toFixed(1)}%</span>
          </div>
        </div>
      </div>

      {/* TWIN ORB + TIME MACHINE */}
      <div className="glass-card p-10 flex flex-col items-center justify-center relative overflow-hidden">
        {/* Glow behind orb */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary/20 blur-[80px] rounded-full pointer-events-none"></div>
        
        <div className="relative w-[240px] h-[240px] flex items-center justify-center">
          <svg width="240" height="240" viewBox="0 0 240 240" className="absolute inset-0">
            <defs>
              <linearGradient id="twin-orb-fill" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#05091F" stopOpacity="0.8" />
              </linearGradient>
              <linearGradient id="twin-orb-gold" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F59E0B" />
                <stop offset="100%" stopColor="#FCD34D" stopOpacity="0.2" />
              </linearGradient>
            </defs>
            
            {/* Outer dashed ring */}
            <circle cx="120" cy="120" r="105" fill="none" stroke="#8B5CF6" strokeWidth="1.5" strokeDasharray="6 4" className="animate-[spin_20s_linear_infinite]" />
            
            {/* Middle solid ring */}
            <circle cx="120" cy="120" r="80" fill="none" stroke="#10B981" strokeWidth="1" strokeOpacity="0.5" className="animate-[spin_15s_linear_infinite_reverse]" />
            
            {/* Inner filled circle */}
            <circle cx="120" cy="120" r="55" fill="url(#twin-orb-fill)" stroke="#8B5CF6" strokeWidth="1" />
            
            {/* Gold arc overlay representing time progression */}
            <path 
              d="M 120 15 A 105 105 0 0 1 225 120" 
              fill="none" 
              stroke="url(#twin-orb-gold)" 
              strokeWidth="4"
              strokeLinecap="round" 
            />
          </svg>
          <span className="font-data text-4xl font-black gradient-text-gold z-10">{selectedYear}</span>
        </div>

        <div className="w-full max-w-md mt-10 space-y-6">
          <div className="flex justify-between items-center text-sm font-semibold text-white/40 uppercase tracking-widest">
            <span>آلة الزمن</span>
            <span className="text-white">{selectedYear}</span>
          </div>
          <Slider 
            defaultValue={[2035]} 
            min={2027} 
            max={2045} 
            step={1}
            value={[selectedYear]}
            onValueChange={(val) => setSelectedYear(val[0])}
            className="w-full"
          />
          <div className="flex justify-between text-xs font-data text-white/30">
            <span>2027</span>
            <span>2045</span>
          </div>
        </div>
      </div>

      {/* LIFE EVENTS GRID */}
      <div className="glass-card p-6">
        <p className="text-sm font-semibold text-white/40 uppercase tracking-widest mb-6">أحداث الحياة المحتملة</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <EventButton active={events.home} onClick={() => toggleEvent('home')} icon={Home} label="شراء منزل" />
          <EventButton active={events.marriage} onClick={() => toggleEvent('marriage')} icon={Heart} label="الزواج" />
          <EventButton active={events.baby} onClick={() => toggleEvent('baby')} icon={Baby} label="طفل" />
          <EventButton active={events.master} onClick={() => toggleEvent('master')} icon={GraduationCap} label="دراسة ماجستير" />
          <EventButton active={events.business} onClick={() => toggleEvent('business')} icon={Briefcase} label="مشروع تجاري" />
          <EventButton active={events.travel} onClick={() => toggleEvent('travel')} icon={Globe} label="سفر حول العالم" />
          <EventButton active={events.retire} onClick={() => toggleEvent('retire')} icon={Palmtree} label="تقاعد مبكر" />
          <EventButton active={events.health} onClick={() => toggleEvent('health')} icon={Shield} label="طارئ صحي" />
        </div>
      </div>

      {/* THREE PATH CARDS */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Safe Path */}
        <div className="glass-card overflow-hidden flex flex-col border-t-2 border-t-blue-500/50">
          <div className="p-6 pb-2">
            <h3 className="text-lg font-bold text-white/90 mb-1">الحياة الآمنة</h3>
            <p className="text-sm text-blue-400 mb-6">عائد 4% • مخاطر منخفضة</p>
            
            <p className="text-sm font-semibold text-white/40 uppercase tracking-widest mb-1">الثروة في {selectedYear}</p>
            <p className="text-3xl font-data font-bold text-blue-100">{Math.round(getValueAtYear(safeData, selectedYear)).toLocaleString()}</p>
            <p className="text-xs text-blue-400 mt-1 font-data">+{(((getValueAtYear(safeData, selectedYear) - currentWealth) / currentWealth) * 100).toFixed(1)}% نمو</p>
          </div>
          
          <div className="h-[120px] w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={safeData.filter(d => d.year <= selectedYear)}>
                <defs>
                  <linearGradient id="twin-safe-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <Area type="monotone" dataKey="wealth" stroke="#3B82F6" fillOpacity={1} fill="url(#twin-safe-grad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="p-4 mt-auto">
            <Button variant="outline" className="w-full border-blue-500/30 text-blue-300 hover:bg-blue-500/10 hover:text-blue-200">ابدأ هذا المسار</Button>
          </div>
        </div>

        {/* Smart Path (Recommended) */}
        <div className="glass-card overflow-hidden flex flex-col border-t-2 border-t-primary shadow-[0_0_30px_rgba(139,92,246,0.15)] ring-1 ring-primary/30 relative scale-105 z-10 bg-[#05091F]/80">
          <div className="absolute top-4 left-4">
            <div className="px-2 py-1 rounded bg-primary/20 text-primary text-xs font-bold border border-primary/30 flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              موصى به
            </div>
          </div>
          <div className="p-6 pb-2">
            <h3 className="text-lg font-bold text-white mb-1">الحياة الذكية</h3>
            <p className="text-sm text-primary mb-6">عائد 8% • مخاطر متوسطة</p>
            
            <p className="text-sm font-semibold text-white/40 uppercase tracking-widest mb-1">الثروة في {selectedYear}</p>
            <p className="text-4xl font-data font-bold gradient-text-purple">{Math.round(getValueAtYear(smartData, selectedYear)).toLocaleString()}</p>
            <p className="text-xs text-primary mt-1 font-data">+{growthRateSmart.toFixed(1)}% نمو</p>
          </div>
          
          <div className="h-[120px] w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={smartData.filter(d => d.year <= selectedYear)}>
                <defs>
                  <linearGradient id="twin-smart-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <Area type="monotone" dataKey="wealth" stroke="#8B5CF6" strokeWidth={2} fillOpacity={1} fill="url(#twin-smart-grad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="p-4 mt-auto">
            <Button className="w-full bg-primary hover:bg-primary/90 text-white glow-purple">ابدأ هذا المسار</Button>
          </div>
        </div>

        {/* Bold Path */}
        <div className="glass-card overflow-hidden flex flex-col border-t-2 border-t-amber-500/50">
          <div className="p-6 pb-2">
            <h3 className="text-lg font-bold text-white/90 mb-1">الحياة الجريئة</h3>
            <p className="text-sm text-amber-400 mb-6">عائد 14% • مخاطر عالية</p>
            
            <p className="text-sm font-semibold text-white/40 uppercase tracking-widest mb-1">الثروة في {selectedYear}</p>
            <p className="text-3xl font-data font-bold text-amber-100">{Math.round(getValueAtYear(boldData, selectedYear)).toLocaleString()}</p>
            <p className="text-xs text-amber-400 mt-1 font-data">+{(((getValueAtYear(boldData, selectedYear) - currentWealth) / currentWealth) * 100).toFixed(1)}% نمو</p>
          </div>
          
          <div className="h-[120px] w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={boldData.filter(d => d.year <= selectedYear)}>
                <defs>
                  <linearGradient id="twin-bold-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#F59E0B" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <Area type="monotone" dataKey="wealth" stroke="#F59E0B" fillOpacity={1} fill="url(#twin-bold-grad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="p-4 mt-auto">
            <Button variant="outline" className="w-full border-amber-500/30 text-amber-300 hover:bg-amber-500/10 hover:text-amber-200">ابدأ هذا المسار</Button>
          </div>
        </div>
      </div>

      {/* AI NARRATIVE BLOCK */}
      <div className="glass-card p-8 border-r-2 border-r-primary relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-64 h-full bg-gradient-to-l from-primary/10 to-transparent pointer-events-none"></div>
        
        <div className="flex items-center gap-3 mb-6 relative z-10">
          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30">
            <Sparkles className="w-5 h-5 text-primary" />
          </div>
          <h2 className="text-xl font-bold flex items-center gap-2">
            التوأم يتحدث
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_8px_rgba(139,92,246,0.8)]"></span>
          </h2>
        </div>

        <blockquote className="text-lg text-white/80 leading-relaxed border-r-4 border-r-primary/50 pr-6 mr-4 italic mb-8 relative z-10">
          "بناءً على مسار <span className="text-primary font-bold">الحياة الذكية</span> والأحداث التي اخترتها، أرى أنك ستصل إلى ثروة قدرها <span className="font-data font-bold text-white">{Math.round(getValueAtYear(smartData, selectedYear)).toLocaleString()} ر.س</span> بحلول عام <span className="font-data font-bold text-white">{selectedYear}</span>. {events.business ? 'مشروعك التجاري سيعزز دخلك بشكل ملحوظ بعد سنوات التأسيس الأولى.' : ''} {events.home ? 'قرار شراء المنزل سيؤثر على سيولتك المبدئية لكنه سيوفر لك استقراراً طويل المدى.' : ''} أنصحك بالبدء في تحسين معدل ادخارك بنسبة 5% إضافية لضمان تحقيق هذا الهدف."
        </blockquote>

        <div className="flex items-center gap-4 relative z-10">
          <Button className="bg-primary hover:bg-primary/90 text-white glow-purple px-8">تطبيق هذه الخطة</Button>
          <Button variant="outline" className="border-white/10 hover:bg-white/5">شارك التوأم</Button>
        </div>
      </div>
    </div>
  );
}

function EventButton({ active, onClick, icon: Icon, label }: { active: boolean, onClick: () => void, icon: any, label: string }) {
  return (
    <button 
      onClick={onClick}
      className={`
        flex flex-col items-center justify-center gap-3 p-4 rounded-xl border transition-all duration-300
        ${active 
          ? 'bg-primary/15 border-primary/50 text-white shadow-[0_0_15px_rgba(139,92,246,0.2)]' 
          : 'bg-white/5 border-white/10 text-white/50 hover:bg-white/10 hover:text-white/80'
        }
      `}
    >
      <Icon className={`w-8 h-8 ${active ? 'text-primary drop-shadow-[0_0_8px_rgba(139,92,246,0.5)]' : ''}`} />
      <span className="text-sm font-medium">{label}</span>
    </button>
  );
}
