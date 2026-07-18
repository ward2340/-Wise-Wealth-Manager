import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { 
  Home, 
  List, 
  Target, 
  PieChart, 
  Bell, 
  Users, 
  LayoutDashboard, 
  GraduationCap, 
  BrainCircuit, 
  BarChart3, 
  ArrowDownRight, 
  ArrowUpRight,
  Wallet,
  TrendingUp,
  TrendingDown,
  PiggyBank,
  Search,
  Settings,
  Pill,
  Plus
} from 'lucide-react';

const navItems = [
  { name: 'المركز', icon: Home, active: true },
  { name: 'المعاملات', icon: List, active: false },
  { name: 'الأهداف المالية', icon: Target, active: false },
  { name: 'الميزانية', icon: PieChart, active: false },
  { name: 'الإنذار المالي', icon: Bell, active: false },
  { name: 'التوأم المالي', icon: Users, active: false },
  { name: 'الساحة', icon: LayoutDashboard, active: false },
  { name: 'الأكاديمية', icon: GraduationCap, active: false },
  { name: 'وعي AI', icon: BrainCircuit, active: false },
  { name: 'التحليلات', icon: BarChart3, active: false },
];

const chartData = [
  { name: 'يناير', value: 18000 },
  { name: 'فبراير', value: 19500 },
  { name: 'مارس', value: 21000 },
  { name: 'أبريل', value: 22800 },
  { name: 'مايو', value: 24100 },
  { name: 'يونيو', value: 25521 },
];

const transactions = [
  { id: 1, title: 'صيدلية الدواء', amount: -125, type: 'expense', category: 'مصروف', date: 'اليوم, ١٠:٣٠ ص', icon: Pill },
  { id: 2, title: 'راتب شهر يونيو', amount: 9700, type: 'income', category: 'دخل', date: 'أمس, ٠٨:٠٠ ص', icon: Wallet },
  { id: 3, title: 'مطعم الرياض', amount: -89, type: 'expense', category: 'مصروف', date: '٢٤ يونيو, ٠٩:١٥ م', icon: Home },
  { id: 4, title: 'فاتورة الكهرباء', amount: -320, type: 'expense', category: 'مصروف', date: '٢٣ يونيو, ١١:٠٠ ص', icon: Target },
  { id: 5, title: 'تحويل لصندوق الطوارئ', amount: 500, type: 'income', category: 'ادخار', date: '٢٠ يونيو, ٠١:٠٠ م', icon: PiggyBank },
];

// Placeholder component for transaction icons to avoid complex mapping
const TransactionIcon = ({ type, id }: { type: string, id: number }) => {
  const isIncome = type === 'income';
  return (
    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${isIncome ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'}`}>
      {isIncome ? <ArrowUpRight className="w-5 h-5" /> : <ArrowDownRight className="w-5 h-5" />}
    </div>
  );
};

export default function AuroraDashboard() {
  return (
    <div 
      className="relative overflow-hidden flex flex-row-reverse font-['Inter'] h-screen" 
      dir="rtl" 
      style={{ backgroundColor: '#05091F', width: '100%' }}
    >
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes aurora-pulse { 
          0%, 100% { opacity: 0.7; transform: scale(1); } 
          50% { opacity: 1; transform: scale(1.05); } 
        }
        @keyframes logo-glow {
          0%, 100% { filter: drop-shadow(0 0 10px rgba(124,58,237,0.5)); }
          50% { filter: drop-shadow(0 0 25px rgba(124,58,237,0.9)); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: .5; }
        }
        .aurora-orb {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          animation: aurora-pulse 10s ease-in-out infinite;
        }
        .glass-card {
          background: rgba(255, 255, 255, 0.06);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
        }
        .glass-card:hover {
          box-shadow: 0 0 30px rgba(124,58,237,0.2);
          border: 1px solid rgba(255, 255, 255, 0.15);
          transition: all 0.3s ease;
        }
        .gradient-text {
          background: linear-gradient(135deg, #A78BFA, #34D399);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .gradient-text-alt {
          background: linear-gradient(135deg, #FDBA74, #F472B6);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .nav-item-active {
          background: rgba(124, 58, 237, 0.15);
          border: 1px solid rgba(124, 58, 237, 0.3);
          color: #D8B4FE;
          box-shadow: 0 0 20px rgba(124, 58, 237, 0.1);
        }
        .nav-item {
          color: rgba(255, 255, 255, 0.5);
          border: 1px solid transparent;
          transition: all 0.2s ease;
        }
        .nav-item:hover {
          background: rgba(255, 255, 255, 0.05);
          color: #FFFFFF;
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.2);
        }
      `}} />

      {/* Aurora Orbs */}
      <div 
        className="aurora-orb" 
        style={{ 
          width: '600px', height: '600px', 
          background: 'rgba(124,58,237,0.15)', 
          filter: 'blur(120px)', 
          top: '-100px', right: '-100px',
          animationDelay: '0s'
        }} 
      />
      <div 
        className="aurora-orb" 
        style={{ 
          width: '500px', height: '500px', 
          background: 'rgba(20,184,166,0.12)', 
          filter: 'blur(100px)', 
          bottom: '-100px', left: '-200px',
          animationDelay: '2s'
        }} 
      />
      <div 
        className="aurora-orb" 
        style={{ 
          width: '400px', height: '400px', 
          background: 'rgba(5,150,105,0.1)', 
          filter: 'blur(80px)', 
          top: '30%', left: '40%',
          animationDelay: '4s'
        }} 
      />

      {/* Sidebar */}
      <aside 
        className="w-64 flex-shrink-0 flex flex-col z-10 border-l border-white/5"
        style={{ background: 'rgba(5,9,31,0.6)', backdropFilter: 'blur(40px)', WebkitBackdropFilter: 'blur(40px)' }}
      >
        <div className="p-8 flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-emerald-500 flex items-center justify-center shadow-lg" style={{ animation: 'pulse 3s ease-in-out infinite' }}>
            <span className="text-white font-bold text-xl">و</span>
          </div>
          <h1 className="text-3xl font-black tracking-tight gradient-text">وعي</h1>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-2 overflow-y-auto custom-scrollbar">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <a 
                key={item.name} 
                href="#"
                className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer ${item.active ? 'nav-item-active font-medium' : 'nav-item'}`}
              >
                <Icon className={`w-5 h-5 ${item.active ? 'text-purple-400' : ''}`} strokeWidth={item.active ? 2.5 : 2} />
                <span className="text-sm">{item.name}</span>
              </a>
            );
          })}
        </nav>

        <div className="p-6 mt-auto border-t border-white/5">
          <div className="flex items-center gap-3 glass-card p-3 rounded-xl cursor-pointer">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple-500/30 to-emerald-500/30 border border-white/10 flex items-center justify-center">
              <span className="text-white font-medium text-sm">أحمد</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">أحمد عبدالله</p>
              <p className="text-xs text-white/50 truncate">باقة النخبة</p>
            </div>
            <Settings className="w-4 h-4 text-white/50" />
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col z-10 overflow-y-auto custom-scrollbar relative">
        
        {/* Header */}
        <header className="px-10 py-8 flex items-center justify-between sticky top-0 z-20 backdrop-blur-md bg-[#05091F]/30 border-b border-white/5">
          <div>
            <h2 className="text-3xl font-bold text-white tracking-tight">لوحة التحكم</h2>
            <p className="text-white/50 text-sm mt-1">مرحباً بك في وعي، نظرة شاملة على وضعك المالي.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="w-4 h-4 text-white/40 absolute right-4 top-1/2 -translate-y-1/2" />
              <input 
                type="text" 
                placeholder="بحث..." 
                className="bg-white/5 border border-white/10 rounded-full py-2 pr-11 pl-4 text-sm text-white focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/50 w-64 transition-all"
              />
            </div>
            <button className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-colors relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full animate-pulse"></span>
            </button>
          </div>
        </header>

        <div className="p-10 space-y-8 flex-1">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            
            {/* Card 1 */}
            <div className="glass-card rounded-2xl p-6 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl -mr-10 -mt-10 transition-all group-hover:bg-purple-500/20"></div>
              <div className="flex justify-between items-start mb-6">
                <div>
                  <p className="text-xs text-white/40 uppercase tracking-widest font-medium mb-1">الرصيد الكلي</p>
                  <h3 className="text-4xl font-bold gradient-text" dir="ltr">25,521 <span className="text-sm text-white/30 font-normal">ر.س</span></h3>
                </div>
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-indigo-500/20 border border-purple-500/20 flex items-center justify-center shadow-[0_0_15px_rgba(124,58,237,0.2)]">
                  <Wallet className="w-6 h-6 text-purple-400" />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="flex items-center gap-1 text-xs font-medium text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-full border border-emerald-500/20">
                  <TrendingUp className="w-3 h-3" /> +12.5%
                </span>
                <span className="text-xs text-white/30">مقارنة بالشهر الماضي</span>
              </div>
            </div>

            {/* Card 2 */}
            <div className="glass-card rounded-2xl p-6 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl -mr-10 -mt-10 transition-all group-hover:bg-emerald-500/20"></div>
              <div className="flex justify-between items-start mb-6">
                <div>
                  <p className="text-xs text-white/40 uppercase tracking-widest font-medium mb-1">دخل الشهر</p>
                  <h3 className="text-4xl font-bold text-white" dir="ltr">9,700 <span className="text-sm text-white/30 font-normal">ر.س</span></h3>
                </div>
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20 border border-emerald-500/20 flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0.2)]">
                  <ArrowUpRight className="w-6 h-6 text-emerald-400" />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="flex items-center gap-1 text-xs font-medium text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-full border border-emerald-500/20">
                  <TrendingUp className="w-3 h-3" /> +2.1%
                </span>
                <span className="text-xs text-white/30">مقارنة بالشهر الماضي</span>
              </div>
            </div>

            {/* Card 3 */}
            <div className="glass-card rounded-2xl p-6 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/10 rounded-full blur-2xl -mr-10 -mt-10 transition-all group-hover:bg-rose-500/20"></div>
              <div className="flex justify-between items-start mb-6">
                <div>
                  <p className="text-xs text-white/40 uppercase tracking-widest font-medium mb-1">مصروفات الشهر</p>
                  <h3 className="text-4xl font-bold text-white" dir="ltr">3,739 <span className="text-sm text-white/30 font-normal">ر.س</span></h3>
                </div>
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-500/20 to-orange-500/20 border border-rose-500/20 flex items-center justify-center shadow-[0_0_15px_rgba(244,63,94,0.2)]">
                  <ArrowDownRight className="w-6 h-6 text-rose-400" />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="flex items-center gap-1 text-xs font-medium text-rose-400 bg-rose-500/10 px-2 py-1 rounded-full border border-rose-500/20">
                  <TrendingDown className="w-3 h-3" /> -5.4%
                </span>
                <span className="text-xs text-white/30">مقارنة بالشهر الماضي</span>
              </div>
            </div>

            {/* Card 4 */}
            <div className="glass-card rounded-2xl p-6 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl -mr-10 -mt-10 transition-all group-hover:bg-blue-500/20"></div>
              <div className="flex justify-between items-start mb-6">
                <div>
                  <p className="text-xs text-white/40 uppercase tracking-widest font-medium mb-1">نسبة الادخار</p>
                  <h3 className="text-4xl font-bold text-white" dir="ltr">61.5<span className="text-2xl text-white/70">%</span></h3>
                </div>
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/20 flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.2)]">
                  <Target className="w-6 h-6 text-blue-400" />
                </div>
              </div>
              <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden mt-4">
                <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full" style={{ width: '61.5%' }}></div>
              </div>
              <p className="text-xs text-white/40 mt-2">الهدف: 70%</p>
            </div>

          </div>

          {/* Divider */}
          <div className="h-[1px] w-full" style={{ background: 'linear-gradient(90deg, transparent, rgba(124,58,237,0.3), transparent)' }}></div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Chart Section */}
            <div className="lg:col-span-2 glass-card rounded-2xl p-6 flex flex-col">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-xl font-bold gradient-text mb-1">نمو الثروة</h3>
                  <p className="text-sm text-white/40">أداء الأصول والسيولة خلال 6 أشهر</p>
                </div>
                <div className="flex bg-white/5 rounded-lg p-1 border border-white/10">
                  <button className="px-4 py-1.5 text-xs font-medium rounded-md bg-white/10 text-white shadow-sm">6 أشهر</button>
                  <button className="px-4 py-1.5 text-xs font-medium rounded-md text-white/50 hover:text-white transition-colors">سنة</button>
                  <button className="px-4 py-1.5 text-xs font-medium rounded-md text-white/50 hover:text-white transition-colors">الكل</button>
                </div>
              </div>
              
              <div className="flex-1 min-h-[300px] w-full" dir="ltr">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="aurora-wealth-grad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#7C3AED" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.04)" />
                    <XAxis 
                      dataKey="name" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 12, fontFamily: 'Inter' }}
                      dy={10}
                    />
                    <YAxis 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 12, fontFamily: 'Inter' }}
                      dx={-10}
                      tickFormatter={(val) => `${val/1000}k`}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'rgba(5,9,31,0.9)', 
                        borderColor: 'rgba(124,58,237,0.3)',
                        borderRadius: '12px',
                        backdropFilter: 'blur(10px)',
                        boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
                        color: '#fff',
                        direction: 'rtl'
                      }}
                      itemStyle={{ color: '#A78BFA' }}
                      labelStyle={{ color: 'rgba(255,255,255,0.5)', marginBottom: '5px' }}
                      formatter={(value: number) => [`${value} ر.س`, 'القيمة']}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="value" 
                      stroke="#7C3AED" 
                      strokeWidth={3}
                      fillOpacity={1} 
                      fill="url(#aurora-wealth-grad)" 
                      activeDot={{ r: 6, fill: '#7C3AED', stroke: '#05091F', strokeWidth: 2 }}
                      dot={{ r: 4, fill: '#7C3AED', strokeWidth: 0 }}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Transactions Section */}
            <div className="glass-card rounded-2xl p-6 flex flex-col">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-white">أحدث المعاملات</h3>
                <button className="text-xs text-purple-400 hover:text-purple-300 transition-colors">عرض الكل</button>
              </div>
              
              <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 -mr-2 space-y-3">
                {transactions.map((tx) => (
                  <div key={tx.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-white/[0.03] transition-colors border border-transparent hover:border-white/5 group cursor-pointer">
                    <div className="flex items-center gap-4">
                      <TransactionIcon type={tx.type} id={tx.id} />
                      <div>
                        <p className="text-sm font-medium text-white mb-0.5 group-hover:text-purple-300 transition-colors">{tx.title}</p>
                        <p className="text-xs text-white/40">{tx.date}</p>
                      </div>
                    </div>
                    <div className="text-left" dir="ltr">
                      <p className={`text-sm font-bold ${tx.type === 'income' ? 'text-emerald-400' : 'text-white'}`}>
                        {tx.type === 'income' ? '+' : ''}{tx.amount} <span className="text-xs font-normal opacity-50">SAR</span>
                      </p>
                      <p className="text-xs text-white/30 text-right mt-0.5" dir="rtl">{tx.category}</p>
                    </div>
                  </div>
                ))}
              </div>

              <button className="w-full mt-6 py-3 rounded-xl bg-purple-600/20 text-purple-300 border border-purple-500/30 font-medium text-sm hover:bg-purple-600/30 transition-colors flex items-center justify-center gap-2">
                <Plus className="w-4 h-4" /> إضافة معاملة
              </button>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}
