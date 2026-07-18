import { useState, useEffect } from "react";
import { 
  Trophy, 
  Target, 
  Flame, 
  Star, 
  Coffee, 
  TrendingUp, 
  Wallet, 
  BarChart, 
  Crown, 
  Sparkles,
  Medal,
  Clock
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ChallengesPage() {
  const [xp, setXp] = useState(0);
  const targetXp = 750;

  useEffect(() => {
    // Animate XP bar on mount
    const timer = setTimeout(() => setXp(targetXp), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="space-y-8 animate-fade-up pb-10">
      {/* HEADER */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-black tracking-tight gradient-text">الساحة</h1>
        <p className="text-lg text-white/60">تحديات مالية تحوّل عاداتك إلى ثروة</p>
      </div>

      {/* PLAYER CARD */}
      <div className="glass-card p-6 md:p-8 flex flex-col md:flex-row items-center gap-8 relative overflow-hidden">
        {/* Glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] pointer-events-none"></div>

        {/* Right: Avatar */}
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-purple-800 flex items-center justify-center text-2xl font-bold border-2 border-primary/30 glow-purple">
            أ
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">أحمد محمد</h2>
            <div className="flex items-center gap-1 text-primary text-sm mt-1">
              <Medal className="w-4 h-4" />
              <span>المستوى 9 — بطل مالي</span>
            </div>
          </div>
        </div>

        {/* Center: XP Bar */}
        <div className="flex-1 w-full max-w-xl mx-auto space-y-2">
          <div className="flex justify-between text-sm font-data">
            <span className="text-primary font-bold">{xp}</span>
            <span className="text-white/40">1000 XP</span>
          </div>
          <div className="h-3 bg-white/10 rounded-full overflow-hidden relative">
            <div 
              className="h-full bg-gradient-to-l from-primary to-purple-600 transition-all duration-1000 ease-out"
              style={{ width: `${(xp / 1000) * 100}%` }}
            ></div>
            {/* Milestone dots */}
            <div className="absolute top-0 left-1/4 w-1 h-3 bg-white/20"></div>
            <div className="absolute top-0 left-2/4 w-1 h-3 bg-white/20"></div>
            <div className="absolute top-0 left-3/4 w-1 h-3 bg-white/20"></div>
          </div>
          <p className="text-xs text-center text-white/40 pt-1">250 نقطة للمستوى القادم</p>
        </div>

        {/* Left: Stats */}
        <div className="flex flex-row md:flex-col gap-6 md:gap-3 text-center md:text-right border-t md:border-t-0 md:border-r border-white/10 pt-4 md:pt-0 md:pr-8 w-full md:w-auto">
          <div>
            <p className="text-xs text-white/40 uppercase mb-1">إجمالي النقاط</p>
            <p className="font-data font-bold text-lg text-white">4,250</p>
          </div>
          <div>
            <p className="text-xs text-white/40 uppercase mb-1">الإنجازات</p>
            <p className="font-data font-bold text-lg text-white">12</p>
          </div>
          <div>
            <p className="text-xs text-white/40 uppercase mb-1">أيام متتالية</p>
            <p className="font-data font-bold text-lg text-emerald-400">7</p>
          </div>
        </div>
      </div>

      {/* ACTIVE CHALLENGES */}
      <div>
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Target className="text-primary w-6 h-6" />
          تحديات نشطة
        </h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          <ChallengeCard 
            title="أسبوع بلا قهوة مختصة"
            description="وفر قيمة القهوة اليومية لمدة أسبوع كامل."
            current={3}
            target={7}
            daysLeft={4}
            points={150}
            color="amber"
            icon={Coffee}
          />
          <ChallengeCard 
            title="تحدي الادخار الصارم"
            description="ادخر 20% من راتبك هذا الشهر."
            current={15}
            target={20}
            daysLeft={2}
            points={500}
            color="emerald"
            icon={TrendingUp}
            urgent
          />
          <ChallengeCard 
            title="مراقبة الميزانية"
            description="لا تتجاوز ميزانية المطاعم هذا الأسبوع."
            current={450}
            target={500}
            daysLeft={1}
            points={200}
            color="blue"
            icon={Wallet}
            urgent
          />
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-start mt-12">
        {/* ACHIEVEMENTS GRID */}
        <div className="flex-1 space-y-8 w-full">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Trophy className="text-gold w-6 h-6" />
            جدار الإنجازات
          </h3>
          
          <div className="space-y-6">
            <AchievementTier 
              title="شائع (Common)" 
              color="gray"
              cards={[
                { title: "أول ريال موفّر", icon: Star, date: "يناير 2026", status: "earned" },
                { title: "7 أيام متتالية", icon: Flame, date: "فبراير 2026", status: "earned" },
                { title: "تجاوزت ميزانيتك 3 مرات", icon: Target, date: "مارس 2026", status: "earned" }
              ]}
            />
            
            <AchievementTier 
              title="نادر (Rare)" 
              color="blue"
              cards={[
                { title: "أسبوع بدون مطاعم", icon: Coffee, date: "أبريل 2026", status: "earned" },
                { title: "وفّرت 10% من راتبك", icon: TrendingUp, date: "مايو 2026", status: "earned" },
                { title: "قناص العروض", icon: Wallet, progress: "3/5", status: "progress" }
              ]}
            />
            
            <AchievementTier 
              title="ملحمي (Epic)" 
              color="purple"
              cards={[
                { title: "معلم الميزانية", icon: Wallet, progress: "3/5 تحديات", status: "progress" },
                { title: "مستثمر ذكي", icon: BarChart, status: "locked" }
              ]}
            />
            
            <AchievementTier 
              title="أسطوري (Legendary)" 
              color="gold"
              cards={[
                { title: "الثروة الخالدة", desc: "حافظ على معدل ادخار 50% لمدة سنة", icon: Crown, status: "locked" },
                { title: "عبقري المال", desc: "أكمل جميع دورات الأكاديمية", icon: Sparkles, status: "locked" }
              ]}
            />
          </div>
        </div>

        {/* LEADERBOARD */}
        <div className="w-full lg:w-96 glass-card p-6 sticky top-6">
          <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
            <Trophy className="text-gold w-5 h-5" />
            متصدرو المملكة
          </h3>
          
          <div className="space-y-1">
            <div className="grid grid-cols-[30px_1fr_60px] gap-2 px-3 py-2 text-xs font-semibold text-white/40 uppercase tracking-wider mb-2">
              <span>#</span>
              <span>الاسم / المستوى</span>
              <span className="text-left">النقاط</span>
            </div>
            
            <LeaderboardRow rank={1} name="محمد الغامدي" level="أسطوري" points="8,420" badgeColor="text-amber-400" />
            <LeaderboardRow rank={2} name="سارة العتيبي" level="ملحمي" points="7,150" badgeColor="text-primary" />
            <LeaderboardRow rank={3} name="فهد الحربي" level="ملحمي" points="6,890" badgeColor="text-primary" />
            <LeaderboardRow rank={4} name="نورة الشهري" level="نادر" points="5,230" badgeColor="text-blue-400" />
            
            <div className="my-2 h-px bg-white/10"></div>
            
            <LeaderboardRow rank={5} name="أحمد محمد (أنت)" level="نادر" points="4,250" badgeColor="text-blue-400" isYou />
          </div>
        </div>
      </div>
    </div>
  );
}

type ChallengeColor = "amber" | "emerald" | "blue";

function ChallengeCard({ title, description, current, target, daysLeft, points, color, icon: Icon, urgent = false }: {
  title: string; description: string; current: number; target: number;
  daysLeft: number; points: number; color: ChallengeColor;
  icon: React.ElementType; urgent?: boolean;
}) {
  const progress = (current / target) * 100;
  
  const colors: Record<ChallengeColor, string> = {
    amber: "border-t-amber-500 text-amber-500 bg-amber-500/10",
    emerald: "border-t-emerald-500 text-emerald-500 bg-emerald-500/10",
    blue: "border-t-blue-500 text-blue-500 bg-blue-500/10",
  };

  const bgColors: Record<ChallengeColor, string> = {
    amber: "bg-amber-500",
    emerald: "bg-emerald-500",
    blue: "bg-blue-500",
  };

  return (
    <div className={`glass-card p-5 border-t-2 ${colors[color].split(" ")[0]} flex flex-col h-full`}>
      <div className="flex justify-between items-start mb-4">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${colors[color].split(" ")[2]}`}>
          <Icon className={`w-5 h-5 ${colors[color].split(" ")[1]}`} />
        </div>
        <div className="bg-amber-500/20 text-amber-400 text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1 font-data">
          <Star className="w-3 h-3" />
          {points} XP
        </div>
      </div>
      
      <h4 className="font-bold text-white mb-1">{title}</h4>
      <p className="text-sm text-white/50 mb-6 flex-1">{description}</p>
      
      <div className="space-y-4">
        <div>
          <div className="flex justify-between text-xs mb-2">
            <span className="text-white/70 font-data">{current} / {target}</span>
            <span className="text-white/40">{Math.round(progress)}%</span>
          </div>
          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
            <div className={`h-full ${bgColors[color]} rounded-full`} style={{ width: `${progress}%` }}></div>
          </div>
        </div>
        
        <div className="flex items-center justify-between pt-2">
          <div className={`text-xs flex items-center gap-1 font-data font-medium ${urgent ? 'text-red-400' : 'text-white/40'}`}>
            <Clock className="w-3 h-3" />
            {daysLeft} أيام متبقية
          </div>
          <Button size="sm" variant="outline" className="h-8 text-xs bg-white/5 hover:bg-white/10 border-white/10">
            تحديث
          </Button>
        </div>
      </div>
    </div>
  );
}

function AchievementTier({ title, color, cards }: { title: string, color: string, cards: any[] }) {
  const styles = {
    gray: "border-white/10",
    blue: "border-blue-500/30 shadow-[0_0_15px_rgba(59,130,246,0.1)]",
    purple: "border-primary/50 shadow-[0_0_20px_rgba(139,92,246,0.2)]",
    gold: "border-amber-500/60 shadow-[0_0_30px_rgba(245,158,11,0.2)] animate-pulse-ring",
  };

  const bgStyles = {
    gray: "bg-white/5",
    blue: "bg-blue-500/10",
    purple: "bg-primary/20",
    gold: "bg-amber-500/20",
  };

  const textStyles = {
    gray: "text-white/50",
    blue: "text-blue-400",
    purple: "text-primary",
    gold: "text-amber-400",
  };

  return (
    <div className="space-y-3">
      <h4 className="text-sm font-semibold text-white/40 uppercase tracking-wider">{title}</h4>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {cards.map((card, i) => (
          <div 
            key={i} 
            className={`
              glass-card p-4 flex items-center gap-4 transition-all duration-300
              ${card.status === 'earned' ? 'bg-emerald-500/5 border-emerald-500/20' : ''}
              ${card.status === 'locked' ? 'opacity-60 grayscale' : ''}
              ${styles[color as keyof typeof styles]}
            `}
          >
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${bgStyles[color as keyof typeof bgStyles]}`}>
              <card.icon className={`w-6 h-6 ${textStyles[color as keyof typeof textStyles]}`} />
            </div>
            <div className="flex-1 min-w-0">
              <h5 className="font-bold text-sm text-white truncate">{card.title}</h5>
              {card.desc && <p className="text-xs text-white/50 truncate mt-0.5">{card.desc}</p>}
              <div className="mt-1 flex items-center gap-2">
                {card.status === 'earned' && <span className="text-xs text-emerald-400 flex items-center gap-1"><Star className="w-3 h-3"/>مكتسب</span>}
                {card.status === 'progress' && <span className="text-xs text-primary font-data">{card.progress}</span>}
                {card.status === 'locked' && <span className="text-xs text-white/30 flex items-center gap-1">مغلق</span>}
                {card.date && <span className="text-[10px] text-white/30 font-data ml-auto">{card.date}</span>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function LeaderboardRow({ rank, name, level, points, badgeColor, isYou = false }: any) {
  return (
    <div className={`
      grid grid-cols-[30px_1fr_60px] gap-2 px-3 py-3 rounded-lg items-center text-sm
      ${isYou ? 'bg-primary/20 border border-primary/30' : 'hover:bg-white/5'}
    `}>
      <span className={`font-data font-bold ${rank <= 3 ? 'text-gold' : 'text-white/50'}`}>#{rank}</span>
      <div className="flex flex-col min-w-0">
        <span className="font-semibold text-white truncate">{name}</span>
        <span className={`text-[10px] ${badgeColor}`}>{level}</span>
      </div>
      <span className="font-data font-bold text-left text-white/80">{points}</span>
    </div>
  );
}
