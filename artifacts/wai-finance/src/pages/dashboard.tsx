import React, { useMemo } from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend 
} from 'recharts';
import { 
  useGetDashboardSummary, 
  useGetRecentActivity, 
  useGetTransactionsByCategory,
  useGetMonthlyTrend
} from '@workspace/api-client-react';
import { Wallet, ArrowUpRight, ArrowDownRight, TrendingUp, Flame, Activity, PieChartIcon } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function Dashboard() {
  const { data: summary, isLoading: isLoadingSummary } = useGetDashboardSummary();
  const { data: recentActivity, isLoading: isLoadingActivity } = useGetRecentActivity();
  const { data: spendStats, isLoading: isLoadingStats } = useGetTransactionsByCategory();
  const { data: trendData, isLoading: isLoadingTrend } = useGetMonthlyTrend();

  const SPEND_COLORS = ['#8B5CF6', '#10B981', '#F59E0B', '#EF4444', '#3B82F6', '#EC4899'];

  const score = 78; // Mocked health score

  return (
    <div className="space-y-8 pb-20 md:pb-8 min-h-[100dvh] pt-4 px-4 md:px-8 max-w-7xl mx-auto">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 animate-fade-up">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold gradient-text mb-2">مرحباً بعودتك، أحمد</h1>
          <p className="text-white/50">نظرة شاملة على ثروتك اليوم</p>
        </div>
        <div className="glass-card flex items-center gap-3 px-5 py-3 rounded-full border-purple-500/30">
          <div className="bg-orange-500/20 p-2 rounded-full">
            <Flame className="w-5 h-5 text-orange-500" />
          </div>
          <span className="text-sm font-bold text-white/90">شعلة الادخار: {summary?.streak || 0} أيام</span>
        </div>
      </div>

      {/* KPI ROW */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Balance */}
        <div className="glass-card p-6 animate-fade-up" style={{ animationDelay: '50ms' }}>
          <div className="flex justify-between items-start mb-4">
            <p className="text-sm font-semibold text-white/40 uppercase tracking-widest">الرصيد الكلي</p>
            <div className="bg-purple-500/20 p-2 rounded-xl text-purple-400">
              <Wallet className="w-5 h-5" />
            </div>
          </div>
          {isLoadingSummary ? (
            <Skeleton className="h-10 w-32 mb-2 bg-white/10" />
          ) : (
            <>
              <p className="text-4xl md:text-5xl font-data font-bold gradient-text">
                {summary?.totalBalance?.toLocaleString('ar-SA')}
              </p>
              <div className="flex items-center gap-2 mt-2">
                <span className="badge-income flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400">
                  <ArrowUpRight className="w-3 h-3" /> +2.5%
                </span>
                <span className="text-xs text-white/30">مقارنة بالشهر الماضي</span>
              </div>
            </>
          )}
        </div>

        {/* Income */}
        <div className="glass-card p-6 animate-fade-up" style={{ animationDelay: '100ms' }}>
          <div className="flex justify-between items-start mb-4">
            <p className="text-sm font-semibold text-white/40 uppercase tracking-widest">دخل الشهر</p>
            <div className="bg-emerald-500/20 p-2 rounded-xl text-emerald-400">
              <ArrowUpRight className="w-5 h-5" />
            </div>
          </div>
          {isLoadingSummary ? (
            <Skeleton className="h-10 w-24 mb-2 bg-white/10" />
          ) : (
            <>
              <p className="text-4xl font-data font-bold gradient-text-emerald">
                {summary?.monthlyIncome?.toLocaleString('ar-SA')}
              </p>
              <p className="text-xs text-white/30 mt-2">ر.س</p>
            </>
          )}
        </div>

        {/* Expenses */}
        <div className="glass-card p-6 animate-fade-up" style={{ animationDelay: '150ms' }}>
          <div className="flex justify-between items-start mb-4">
            <p className="text-sm font-semibold text-white/40 uppercase tracking-widest">مصروفات الشهر</p>
            <div className="bg-red-500/20 p-2 rounded-xl text-red-400">
              <ArrowDownRight className="w-5 h-5" />
            </div>
          </div>
          {isLoadingSummary ? (
            <Skeleton className="h-10 w-24 mb-2 bg-white/10" />
          ) : (
            <>
              <p className="text-4xl font-data font-bold text-red-400">
                {summary?.monthlyExpenses?.toLocaleString('ar-SA')}
              </p>
              <p className="text-xs text-white/30 mt-2">ر.س</p>
            </>
          )}
        </div>

        {/* Savings Rate */}
        <div className="glass-card p-6 animate-fade-up" style={{ animationDelay: '200ms' }}>
          <div className="flex justify-between items-start mb-4">
            <p className="text-sm font-semibold text-white/40 uppercase tracking-widest">نسبة الادخار</p>
            <div className="bg-amber-500/20 p-2 rounded-xl text-amber-400">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          {isLoadingSummary ? (
            <Skeleton className="h-10 w-20 mb-2 bg-white/10" />
          ) : (
            <>
              <p className="text-4xl font-data font-bold gradient-text-gold">
                {summary?.savingsRate}%
              </p>
              <p className="text-xs text-white/30 mt-2">من إجمالي الدخل</p>
            </>
          )}
        </div>
      </div>

      {/* CHARTS ROW */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-up" style={{ animationDelay: '250ms' }}>
        {/* Wealth Chart */}
        <div className="lg:col-span-2 glass-card p-6">
          <h2 className="text-base font-bold text-white/90 mb-6">نمو الثروة</h2>
          <div className="h-[250px] w-full">
            {isLoadingTrend ? (
              <Skeleton className="h-full w-full bg-white/10" />
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData || []} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="dash-wealth-grad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis 
                    dataKey="month" 
                    stroke="rgba(255,255,255,0.1)" 
                    tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} 
                    tickLine={false} 
                    axisLine={false} 
                  />
                  <YAxis 
                    stroke="rgba(255,255,255,0.1)" 
                    tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11, fontFamily: 'Space Grotesk' }} 
                    tickLine={false} 
                    axisLine={false} 
                  />
                  <Tooltip 
                    contentStyle={{ background: 'rgba(5,9,31,0.9)', border: '1px solid rgba(139,92,246,0.3)', borderRadius: '12px', color: 'white' }}
                    itemStyle={{ fontFamily: 'Space Grotesk' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="income" 
                    stroke="#8B5CF6" 
                    strokeWidth={2}
                    fillOpacity={1} 
                    fill="url(#dash-wealth-grad)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Health Score Gauge */}
        <div className="glass-card p-6 flex flex-col items-center justify-center relative">
          <h2 className="text-base font-bold text-white/90 absolute top-6 right-6">المؤشر العام</h2>
          <div className="relative mt-8">
            <svg width="200" height="120" viewBox="0 0 200 120">
              <defs>
                <linearGradient id="dash-health-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#8B5CF6" />
                  <stop offset="100%" stopColor="#10B981" />
                </linearGradient>
              </defs>
              {/* Background Arc */}
              <path 
                d="M 20 100 A 80 80 0 0 1 180 100" 
                fill="none" 
                stroke="rgba(255,255,255,0.05)" 
                strokeWidth="16" 
                strokeLinecap="round" 
              />
              {/* Foreground Arc */}
              <path 
                d="M 20 100 A 80 80 0 0 1 180 100" 
                fill="none" 
                stroke="url(#dash-health-grad)" 
                strokeWidth="16" 
                strokeLinecap="round" 
                strokeDasharray="251.2" 
                strokeDashoffset={251.2 - (score / 100) * 251.2} 
                className="transition-all duration-1000 ease-out" 
              />
            </svg>
            <div className="absolute bottom-2 left-0 right-0 flex flex-col items-center">
              <span className="text-5xl font-data font-bold gradient-text">{score}</span>
              <span className="text-xs font-semibold text-white/40 uppercase tracking-widest mt-2">صحة مالية</span>
            </div>
          </div>
          <p className="text-sm text-white/60 text-center mt-6">
            مؤشر صحتك المالية في تحسن مستمر. استمر في الادخار!
          </p>
        </div>
      </div>

      {/* BOTTOM ROW */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fade-up" style={{ animationDelay: '300ms' }}>
        {/* Recent Activity */}
        <div className="glass-card p-6 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-base font-bold text-white/90">أحدث العمليات</h2>
            <button className="text-sm text-purple-400 hover:text-purple-300 transition-colors">عرض الكل</button>
          </div>
          <div className="space-y-4 flex-1">
            {isLoadingActivity ? (
              Array(4).fill(0).map((_, i) => <Skeleton key={i} className="h-16 w-full bg-white/10 rounded-xl" />)
            ) : recentActivity?.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-white/40 py-8">
                <Activity className="w-12 h-12 mb-3 opacity-20" />
                <p>لا توجد نشاطات حديثة</p>
              </div>
            ) : (
              recentActivity?.slice(0, 5).map((activity, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/5">
                  <div className="flex items-center gap-4">
                    <div className={`p-2.5 rounded-xl ${activity.type === 'goal' ? 'bg-purple-500/10 text-purple-400' : 'bg-white/5 text-white/60'}`}>
                      {activity.icon === 'target' ? <TrendingUp className="w-5 h-5" /> : <Wallet className="w-5 h-5" />}
                    </div>
                    <div>
                      <p className="font-semibold text-white/90 text-sm">{activity.description}</p>
                      <p className="text-xs text-white/40 mt-1">{new Date(activity.date).toLocaleDateString('ar-SA')}</p>
                    </div>
                  </div>
                  <span className={`font-data font-semibold text-sm ${(activity.amount ?? 0) > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                    {(activity.amount ?? 0) > 0 ? '+' : ''}{(activity.amount ?? 0).toLocaleString('ar-SA')} ر.س
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Spend Breakdown */}
        <div className="glass-card p-6 flex flex-col">
          <h2 className="text-base font-bold text-white/90 mb-6">تحليل المصروفات</h2>
          <div className="flex-1 flex flex-col items-center justify-center relative min-h-[250px]">
            {isLoadingStats ? (
              <Skeleton className="h-48 w-48 rounded-full bg-white/10" />
            ) : spendStats?.length === 0 ? (
              <div className="flex flex-col items-center justify-center text-white/40">
                <PieChartIcon className="w-12 h-12 mb-3 opacity-20" />
                <p>لا توجد بيانات مصروفات</p>
              </div>
            ) : (
              <>
                <ResponsiveContainer width="100%" height={220}>
                  <PieChart>
                    <Tooltip 
                      contentStyle={{ background: 'rgba(5,9,31,0.9)', border: '1px solid rgba(139,92,246,0.3)', borderRadius: '12px', color: 'white' }}
                      itemStyle={{ fontFamily: 'Space Grotesk' }}
                      formatter={(value: number) => [`${value.toLocaleString('ar-SA')} ر.س`, 'المبلغ']}
                    />
                    <Pie
                      data={spendStats}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={5}
                      dataKey="total"
                      nameKey="category"
                      stroke="none"
                    >
                      {spendStats?.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={SPEND_COLORS[index % SPEND_COLORS.length]} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="grid grid-cols-2 gap-x-4 gap-y-2 mt-4 w-full">
                  {spendStats?.map((entry, index) => (
                    <div key={index} className="flex items-center gap-2 text-xs">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: SPEND_COLORS[index % SPEND_COLORS.length] }} />
                      <span className="text-white/70 truncate flex-1">{entry.category}</span>
                      <span className="font-data text-white/50">{entry.total.toLocaleString('ar-SA')}</span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
