import { Trophy, Star, Shield, Flame, Sword, Medal, Crown } from "lucide-react";
import { useEffect, useState } from "react";

export default function ArenaPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const achievements = [
    { title: "أول ريال موفّر", desc: "ابدأ رحلة الادخار", type: "common", earned: true, date: "2026/01/15", icon: Star },
    { title: "سيد الميزانية", desc: "التزم بالميزانية لشهر", type: "common", earned: true, date: "2026/02/01", icon: Shield },
    { title: "أسبوع صافي", desc: "أسبوع بدون مصاريف غير ضرورية", type: "rare", earned: true, date: "2026/03/10", icon: Flame },
    { title: "معلم الميزانية", desc: "أكمل 5 تحديات", type: "epic", earned: false, progress: "3/5", icon: Sword },
    { title: "المستثمر الأول", desc: "قم بأول استثمار وهمي", type: "rare", earned: false, progress: "0/1", icon: Star },
    { title: "الثروة الخالدة", desc: "صل إلى 100,000 ريال في المحاكي", type: "legendary", earned: false, progress: "0/100k", icon: Crown },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center border border-primary/50 glow-purple">
          <Trophy className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h1 className="text-3xl font-black">الساحة</h1>
          <p className="text-muted-foreground mt-1">تنافس وتحدّ نفسك في رحلتك المالية</p>
        </div>
      </div>

      {/* User Card */}
      <div className="glass-card p-6 md:p-8 flex flex-col md:flex-row items-center gap-8 relative overflow-hidden border-gold/30">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 rounded-full blur-3xl -z-10"></div>
        
        <div className="flex flex-col items-center gap-2 shrink-0">
          <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-primary via-secondary to-gold p-1 shadow-xl glow-gold">
            <div className="w-full h-full rounded-full bg-[#04030a] flex items-center justify-center text-3xl font-black text-white">أ</div>
          </div>
          <div className="bg-primary/20 text-primary border border-primary/30 px-4 py-1 rounded-full text-sm font-bold mt-2">المستوى 9</div>
        </div>

        <div className="flex-1 w-full space-y-6">
          <div className="flex justify-between items-end">
            <div>
              <h2 className="text-2xl font-bold">أحمد محمد</h2>
              <p className="text-muted-foreground flex items-center gap-2 mt-1">
                <Flame className="w-4 h-4 text-orange-500" /> 7 أيام متتالية
              </p>
            </div>
            <div className="text-right">
              <span className="text-4xl font-black gradient-text-gold">4,250</span>
              <span className="text-sm text-muted-foreground block">إجمالي النقاط</span>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-sm mb-2 font-bold">
              <span>تقدم المستوى (750/1000 XP)</span>
              <span className="text-primary">باقي 250 XP للمستوى 10</span>
            </div>
            <div className="h-4 w-full bg-white/10 rounded-full overflow-hidden border border-white/5 relative">
              <div 
                className="absolute top-0 right-0 h-full bg-gradient-to-l from-gold to-primary transition-all duration-1500 ease-out"
                style={{ width: mounted ? '75%' : '0%' }}
              ></div>
              <div className="absolute inset-0 flex justify-between px-2 items-center opacity-30 text-[10px]">
                <span>250</span><span>500</span><span>750</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Achievements */}
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Medal className="w-5 h-5 text-gold" />
            جدار الإنجازات
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {achievements.map((ach, i) => {
              const border = ach.type === 'common' ? 'border-white/10' : 
                            ach.type === 'rare' ? 'border-blue-500/50 glow-blue' : 
                            ach.type === 'epic' ? 'border-primary/50 glow-purple' : 
                            'border-yellow-500/50 glow-gold animate-pulse';
              const badgeBg = ach.type === 'common' ? 'bg-white/10 text-white' : 
                            ach.type === 'rare' ? 'bg-blue-500/20 text-blue-400' : 
                            ach.type === 'epic' ? 'bg-primary/20 text-primary' : 
                            'bg-yellow-500/20 text-yellow-400';
              const name = ach.type === 'common' ? 'شائع' : ach.type === 'rare' ? 'نادر' : ach.type === 'epic' ? 'ملحمي' : 'أسطوري';
              
              return (
                <div key={i} className={`glass-card p-5 relative overflow-hidden ${border} ${!ach.earned ? 'opacity-70 grayscale-[0.3]' : ''}`}>
                  <div className="flex justify-between items-start mb-3">
                    <div className={`p-2 rounded-lg ${badgeBg}`}><ach.icon className="w-5 h-5" /></div>
                    <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${badgeBg}`}>{name}</span>
                  </div>
                  <h4 className="font-bold text-lg mb-1">{ach.title}</h4>
                  <p className="text-sm text-muted-foreground mb-4">{ach.desc}</p>
                  
                  {ach.earned ? (
                    <div className="flex items-center gap-2 text-secondary text-xs font-bold bg-secondary/10 w-fit px-3 py-1 rounded-full">
                      مكتسب <span className="opacity-70 font-normal">({ach.date})</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-muted-foreground text-xs font-bold bg-white/5 w-fit px-3 py-1 rounded-full">
                      مقفل <span className="opacity-70 font-normal">({ach.progress})</span>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Leaderboard */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Crown className="w-5 h-5 text-gold" />
            لوحة الصدارة (السعودية)
          </h3>
          <div className="glass-card p-2 border-white/10">
            {[
              { rank: 1, name: "خالد س.", points: 12500, avatar: "خ", isUser: false },
              { rank: 2, name: "سارة م.", points: 11200, avatar: "س", isUser: false },
              { rank: 3, name: "عبدالله ع.", points: 9800, avatar: "ع", isUser: false },
              { rank: 4, name: "أحمد محمد", points: 4250, avatar: "أ", isUser: true },
              { rank: 5, name: "نورة ف.", points: 4100, avatar: "ن", isUser: false },
            ].map(user => (
              <div key={user.rank} className={`flex items-center justify-between p-4 rounded-xl mb-1 ${user.isUser ? 'bg-primary/20 border border-primary/30 glow-purple' : 'hover:bg-white/5'}`}>
                <div className="flex items-center gap-4">
                  <span className={`font-black w-6 text-center ${user.rank === 1 ? 'text-gold text-xl' : user.rank === 2 ? 'text-gray-300' : user.rank === 3 ? 'text-amber-700' : 'text-muted-foreground'}`}>
                    #{user.rank}
                  </span>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${user.isUser ? 'bg-primary text-white' : 'bg-white/10'}`}>
                    {user.avatar}
                  </div>
                  <span className={`font-bold ${user.isUser ? 'text-primary' : ''}`}>{user.name}</span>
                </div>
                <span className="font-black gradient-text-gold">{user.points}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
