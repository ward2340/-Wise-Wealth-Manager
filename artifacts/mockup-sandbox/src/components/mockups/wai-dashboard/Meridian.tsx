import React, { useState } from 'react';
import {
  LayoutDashboard,
  ArrowLeftRight,
  Target,
  PieChart as PieChartIcon,
  AlertTriangle,
  Users,
  Brain,
  BarChart3,
  MessageSquare,
  BookOpen,
  Activity,
  Search,
  Bell,
  ChevronLeft,
  TrendingUp,
  TrendingDown,
  Wallet,
  ArrowDownToLine,
  ArrowUpFromLine,
  Percent,
  Pill,
  Banknote,
  Coffee,
  Zap,
  MoreVertical
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

// --- Data ---
const wealthData = [
  { name: 'يناير', value: 18000 },
  { name: 'فبراير', value: 19500 },
  { name: 'مارس', value: 21000 },
  { name: 'أبريل', value: 22800 },
  { name: 'مايو', value: 24100 },
  { name: 'يونيو', value: 25521 },
];

const expensesData = [
  { name: 'طعام', value: 35, color: '#4F46E5' },
  { name: 'مواصلات', value: 20, color: '#0D9488' },
  { name: 'تسوق', value: 25, color: '#D97706' },
  { name: 'أخرى', value: 20, color: '#94A3B8' },
];

const transactions = [
  { id: 1, name: 'صيدلية الدواء', type: 'expense', amount: 125, date: '12 يونيو', icon: Pill, color: 'text-red-600', bg: 'bg-red-50' },
  { id: 2, name: 'راتب شهر يونيو', type: 'income', amount: 9700, date: '10 يونيو', icon: Banknote, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  { id: 3, name: 'مطعم الرياض', type: 'expense', amount: 89, date: '8 يونيو', icon: Coffee, color: 'text-amber-600', bg: 'bg-amber-50' },
  { id: 4, name: 'فاتورة الكهرباء', type: 'expense', amount: 320, date: '5 يونيو', icon: Zap, color: 'text-blue-600', bg: 'bg-blue-50' },
  { id: 5, name: 'تحويل لصندوق الطوارئ', type: 'savings', amount: 500, date: '1 يونيو', icon: Wallet, color: 'text-indigo-600', bg: 'bg-indigo-50' },
];

const navItems = [
  { id: 'dashboard', label: 'المركز', icon: LayoutDashboard, isGroup: false },
  { id: 'transactions', label: 'المعاملات', icon: ArrowLeftRight, isGroup: false },
  { id: 'goals', label: 'الأهداف المالية', icon: Target, isGroup: false },
  { id: 'budget', label: 'الميزانية', icon: PieChartIcon, isGroup: false },
  
  { id: 'g1', label: 'أدوات متقدمة', isGroup: true },
  { id: 'alert', label: 'الإنذار المالي', icon: AlertTriangle, isGroup: false },
  { id: 'twin', label: 'التوأم المالي', icon: Users, isGroup: false },
  { id: 'ai', label: 'وعي AI', icon: Brain, isGroup: false },
  { id: 'analytics', label: 'التحليلات', icon: BarChart3, isGroup: false },

  { id: 'g2', label: 'المجتمع', isGroup: true },
  { id: 'arena', label: 'الساحة', icon: MessageSquare, isGroup: false },
  { id: 'academy', label: 'الأكاديمية', icon: BookOpen, isGroup: false },
];

const kpiCards = [
  {
    title: 'الرصيد الكلي',
    amount: '25,521',
    suffix: 'ر.س',
    icon: Wallet,
    iconColor: 'text-[#4F46E5]',
    iconBg: 'bg-[#EEECFC]',
    trend: '+12.5%',
    trendColor: 'green',
    sparklineData: [18, 19, 21, 22, 24, 25.5],
    sparklinkColor: '#4F46E5',
  },
  {
    title: 'دخل الشهر',
    amount: '9,700',
    suffix: 'ر.س',
    icon: ArrowDownToLine,
    iconColor: 'text-[#059669]',
    iconBg: 'bg-[#ECFDF5]',
    trend: '+2.1%',
    trendColor: 'green',
    sparklineData: [9, 9, 9, 9.5, 9.5, 9.7],
    sparklinkColor: '#059669',
  },
  {
    title: 'مصروفات الشهر',
    amount: '3,739',
    suffix: 'ر.س',
    icon: ArrowUpFromLine,
    iconColor: 'text-[#DC2626]',
    iconBg: 'bg-[#FEF2F2]',
    trend: '-4.3%',
    trendColor: 'green',
    sparklineData: [4.2, 3.8, 4.5, 3.5, 3.9, 3.7],
    sparklinkColor: '#DC2626',
  },
  {
    title: 'نسبة الادخار',
    amount: '61.5',
    suffix: '%',
    icon: Percent,
    iconColor: 'text-[#0D9488]',
    iconBg: 'bg-[#F0FDFA]',
    trend: '+5.0%',
    trendColor: 'green',
    sparklineData: [45, 50, 52, 58, 60, 61.5],
    sparklinkColor: '#0D9488',
  }
];

// --- Subcomponents ---

const Sparkline = ({ data, color }: { data: number[], color: string }) => {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  return (
    <div className="flex items-end gap-1 h-6 w-20">
      {data.map((val, i) => {
        const height = 25 + ((val - min) / range) * 75;
        return (
          <div 
            key={i} 
            className="w-full rounded-t-sm opacity-80 transition-all hover:opacity-100"
            style={{ height: `${height}%`, backgroundColor: color }}
          />
        );
      })}
    </div>
  );
};

const KpiCard = ({ title, amount, suffix, icon: Icon, iconColor, iconBg, trend, trendColor, sparklineData, sparklinkColor }: any) => (
  <div className="bg-white border border-[#E5E8F0] shadow-[0_1px_3px_rgba(0,0,0,0.06),_0_4px_12px_rgba(0,0,0,0.04)] rounded-xl p-6 transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_4px_6px_rgba(0,0,0,0.08),_0_12px_24px_rgba(0,0,0,0.06)] flex flex-col gap-4">
    <div className="flex justify-between items-center">
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${iconBg}`}>
          <Icon className={`w-5 h-5 ${iconColor}`} />
        </div>
        <div className="text-[#475569] text-sm font-semibold">{title}</div>
      </div>
      <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold ${
        trendColor === 'green' ? 'bg-[#ECFDF5] text-[#059669]' : 'bg-[#FEF2F2] text-[#DC2626]'
      }`}>
        {trendColor === 'green' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
        <span dir="ltr">{trend}</span>
      </div>
    </div>
    <div className="flex justify-between items-end">
      <div className="flex items-baseline gap-1 font-['Plus_Jakarta_Sans']">
        <span className="text-3xl lg:text-4xl font-bold text-[#1E1B4B]">{amount}</span>
        <span className="text-sm font-semibold text-[#94A3B8]">{suffix}</span>
      </div>
      <Sparkline data={sparklineData} color={sparklinkColor} />
    </div>
  </div>
);


// --- Main Component ---

export default function MeridianDashboard() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div dir="rtl" className="flex h-screen bg-[#F4F6FA] text-slate-800 font-sans overflow-hidden" style={{ fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif' }}>
      
      {/* Sidebar */}
      <aside className="w-64 bg-white border-l border-[#E5E8F0] flex flex-col shadow-sm shrink-0 h-full overflow-y-auto hidden md:flex">
        <div className="h-16 flex items-center px-6 border-b border-[#E5E8F0] shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#4F46E5] text-white flex items-center justify-center font-bold">
              <Activity className="w-5 h-5" />
            </div>
            <span className="text-2xl font-black text-[#1E1B4B] tracking-tight">وعي</span>
          </div>
        </div>

        <nav className="flex-1 py-6 flex flex-col">
          {navItems.map((item, index) => {
            if (item.isGroup) {
              return (
                <div key={index} className="px-6 mt-6 mb-2 text-[10px] font-bold text-[#94A3B8] uppercase tracking-widest">
                  {item.label}
                </div>
              );
            }
            
            const isActive = item.id === 'dashboard';
            return (
              <a
                key={index}
                href={`#${item.id}`}
                className={`flex items-center gap-3 px-6 py-3 text-sm font-semibold transition-all
                  ${isActive 
                    ? 'text-[#4F46E5] border-r-2 border-[#4F46E5]' 
                    : 'text-[#475569] hover:bg-[#F8F9FC] hover:text-[#1E1B4B] border-r-2 border-transparent'
                  }`}
                style={isActive ? { background: 'linear-gradient(135deg, rgba(79,70,229,0.08), rgba(79,70,229,0.02))' } : {}}
              >
                <item.icon className={`w-5 h-5 ${isActive ? 'text-[#4F46E5]' : 'text-[#94A3B8]'}`} />
                <span>{item.label}</span>
              </a>
            );
          })}

          <div className="mt-auto px-6 pt-8">
            <div className="bg-gradient-to-br from-[#4F46E5] to-[#312E81] rounded-xl p-5 text-white shadow-lg relative overflow-hidden group cursor-pointer">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full blur-2xl -mr-10 -mt-10 transition-transform group-hover:scale-150" />
              <div className="relative z-10">
                <div className="text-[10px] font-bold text-indigo-200 uppercase tracking-widest mb-2">ترقية للمؤسسات</div>
                <div className="text-sm font-bold mb-4 leading-snug">احصل على التقارير الاحترافية المتقدمة</div>
                <button className="w-full bg-white text-[#4F46E5] hover:bg-indigo-50 font-bold text-xs py-2.5 rounded-lg transition-colors shadow-sm">
                  ترقية الآن
                </button>
              </div>
            </div>
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        
        {/* Header */}
        <header className="h-16 bg-white border-b border-[#E5E8F0] shadow-[0_1px_2px_rgba(0,0,0,0.02)] px-8 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3 bg-[#F4F6FA] px-4 py-2 rounded-lg border border-transparent focus-within:border-[#E5E8F0] focus-within:bg-white focus-within:shadow-sm transition-all w-72">
            <Search className="w-4 h-4 text-[#94A3B8]" />
            <input 
              type="text" 
              placeholder="ابحث عن معاملة، هدف..." 
              className="bg-transparent border-none outline-none text-sm w-full text-[#0F172A] placeholder:text-[#94A3B8]"
            />
          </div>
          
          <div className="flex items-center gap-5">
            <button className="relative text-[#64748B] hover:text-[#1E1B4B] transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-[#DC2626] rounded-full border-2 border-white"></span>
            </button>
            <div className="w-px h-6 bg-[#E5E8F0]"></div>
            <div className="flex items-center gap-3 cursor-pointer group">
              <div className="text-left hidden md:block" dir="ltr">
                <div className="text-sm font-bold text-[#0F172A] group-hover:text-[#4F46E5] transition-colors">أحمد عبدالله</div>
                <div className="text-[11px] font-semibold text-[#94A3B8] text-right">حساب شخصي</div>
              </div>
              <div className="w-9 h-9 rounded-full bg-[#1E1B4B] text-white flex items-center justify-center font-bold text-sm shadow-inner">
                أ
              </div>
            </div>
          </div>
        </header>

        {/* Scrollable Dashboard Area */}
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-6xl mx-auto">
            
            {/* Breadcrumbs & Title */}
            <div className="mb-6">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#94A3B8] mb-2">
                <span className="hover:text-[#1E1B4B] cursor-pointer transition-colors">الرئيسية</span>
                <ChevronLeft className="w-3 h-3" />
                <span className="text-[#4F46E5]">المركز</span>
              </div>
              <h1 className="text-2xl font-bold text-[#1E1B4B]">مرحباً بعودتك، أحمد 👋</h1>
            </div>

            {/* KPI Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {kpiCards.map((kpi, idx) => (
                <KpiCard key={idx} {...kpi} />
              ))}
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
              
              {/* Main Area Chart */}
              <div className="lg:col-span-2 bg-white border border-[#E5E8F0] shadow-[0_1px_3px_rgba(0,0,0,0.06)] rounded-xl p-6">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-[#1E1B4B] font-bold text-lg">نمو الثروة</h3>
                  <div className="flex bg-[#F8F9FC] rounded-lg p-1 border border-[#E5E8F0]">
                    {['6 أشهر', 'سنة', 'كل الوقت'].map((tab, i) => (
                      <button 
                        key={i} 
                        onClick={() => setActiveTab(i)}
                        className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all ${
                          activeTab === i 
                            ? 'bg-white text-[#4F46E5] shadow-sm' 
                            : 'text-[#64748B] hover:text-[#1E1B4B]'
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="h-[280px] w-full" dir="ltr">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={wealthData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="meridian-wealth-grad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.15}/>
                          <stop offset="95%" stopColor="#4F46E5" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#F1F5F9" />
                      <XAxis 
                        dataKey="name" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fill: '#94A3B8', fontSize: 12, fontWeight: 600, fontFamily: 'inherit' }} 
                        dy={10} 
                      />
                      <YAxis 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fill: '#94A3B8', fontSize: 12, fontWeight: 600, fontFamily: 'inherit' }}
                        tickFormatter={(val) => `${val/1000}k`}
                      />
                      <RechartsTooltip 
                        contentStyle={{ borderRadius: '12px', border: '1px solid #E5E8F0', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', fontFamily: 'inherit', textAlign: 'right' }}
                        itemStyle={{ color: '#1E1B4B', fontWeight: 'bold' }}
                        formatter={(value) => [`${value} ر.س`, 'نمو الثروة']}
                        labelStyle={{ color: '#64748B', fontWeight: 600, marginBottom: '4px' }}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="value" 
                        stroke="#4F46E5" 
                        strokeWidth={3}
                        fill="url(#meridian-wealth-grad)" 
                        activeDot={{ r: 6, fill: '#4F46E5', stroke: '#fff', strokeWidth: 2, className: "shadow-sm" }}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Donut Chart */}
              <div className="bg-white border border-[#E5E8F0] shadow-[0_1px_3px_rgba(0,0,0,0.06)] rounded-xl p-6 flex flex-col">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-[#1E1B4B] font-bold text-lg">توزيع المصروفات</h3>
                  <button className="text-[#94A3B8] hover:text-[#1E1B4B] transition-colors p-1">
                    <MoreVertical className="w-5 h-5" />
                  </button>
                </div>
                <div className="flex-1 flex flex-col justify-center relative min-h-[220px]" dir="ltr">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={expensesData}
                        innerRadius="65%"
                        outerRadius="90%"
                        paddingAngle={4}
                        dataKey="value"
                        stroke="none"
                        cornerRadius={4}
                      >
                        {expensesData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <RechartsTooltip 
                        contentStyle={{ borderRadius: '12px', border: '1px solid #E5E8F0', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', fontFamily: 'inherit', textAlign: 'right' }}
                        itemStyle={{ color: '#1E1B4B', fontWeight: 'bold' }}
                        formatter={(value) => [`${value}%`, 'النسبة']}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                  
                  {/* Center Content */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <div className="text-xs font-semibold text-[#64748B]">إجمالي المصروفات</div>
                    <div className="text-2xl font-bold text-[#1E1B4B] mt-0.5 font-['Plus_Jakarta_Sans']">3,739</div>
                  </div>
                </div>
                
                <div className="flex flex-wrap justify-center gap-x-5 gap-y-3 mt-4">
                  {expensesData.map((entry, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-md shadow-sm" style={{ backgroundColor: entry.color }} />
                      <span className="text-xs font-semibold text-[#475569]">{entry.name}</span>
                      <span className="text-xs font-bold text-[#1E1B4B] font-['Plus_Jakarta_Sans']">{entry.value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Transactions Section */}
            <div className="bg-white border border-[#E5E8F0] shadow-[0_1px_3px_rgba(0,0,0,0.06)] rounded-xl overflow-hidden mt-6">
              <div className="px-6 py-5 border-b border-[#E5E8F0] flex justify-between items-center bg-[#F8F9FC]/50">
                <h3 className="text-[#1E1B4B] font-bold text-lg">آخر المعاملات</h3>
                <button className="text-sm font-semibold text-[#4F46E5] hover:text-indigo-700 transition-colors">عرض الكل</button>
              </div>
              <div className="divide-y divide-[#F1F5F9]">
                {transactions.map((tx) => {
                  const isPositive = tx.type === 'income' || tx.type === 'savings';
                  return (
                    <div key={tx.id} className="px-6 py-4 flex items-center justify-between hover:bg-[#F8F9FC] transition-colors cursor-pointer group">
                      <div className="flex items-center gap-4">
                        <div className={`w-11 h-11 rounded-xl flex items-center justify-center shadow-sm ${tx.bg}`}>
                          <tx.icon className={`w-5 h-5 ${tx.color}`} />
                        </div>
                        <div>
                          <div className="text-[#0F172A] font-bold text-sm mb-0.5">{tx.name}</div>
                          <div className="text-[#64748B] text-xs font-semibold">{tx.date}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div dir="ltr" className={`px-3 py-1.5 rounded-lg text-sm font-bold shadow-sm border ${
                          isPositive 
                            ? 'bg-[#ECFDF5] text-[#059669] border-[#D1FAE5]' 
                            : 'bg-white text-[#0F172A] border-[#E2E8F0]'
                        }`}>
                          {isPositive ? '+' : '-'}{tx.amount} <span className="text-xs font-semibold opacity-70">ر.س</span>
                        </div>
                        <MoreVertical className="w-5 h-5 text-[#CBD5E1] group-hover:text-[#94A3B8] transition-colors" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}
