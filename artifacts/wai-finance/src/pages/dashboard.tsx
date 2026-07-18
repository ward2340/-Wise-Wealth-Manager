import { useMemo } from 'react';
import { Link } from 'wouter';
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell,
} from 'recharts';
import {
  useGetDashboardSummary,
  useGetRecentActivity,
  useGetTransactionsByCategory,
  useGetMonthlyTrend,
} from '@workspace/api-client-react';
import {
  Wallet, ArrowUpRight, ArrowDownRight, TrendingUp, Flame,
  Activity, Target, Bot, ChevronLeft, ArrowRightLeft,
  BarChart3, Shield,
} from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

/* ── read saved profile ── */
function useProfile() {
  try {
    const raw = localStorage.getItem('wai-user-profile');
    if (raw) return JSON.parse(raw) as { name?: string; salary?: string };
  } catch {}
  return {};
}

const COLORS = ['#8B5CF6', '#10B981', '#F59E0B', '#EF4444', '#3B82F6', '#EC4899'];

/* ── tiny stat badge ── */
function Badge({ up, label }: { up: boolean; label: string }) {
  return (
    <span
      className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full"
      style={{
        background: up ? 'rgba(16,185,129,0.12)' : 'rgba(239,68,68,0.12)',
        color: up ? '#10B981' : '#EF4444',
      }}
    >
      {up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
      {label}
    </span>
  );
}

/* ── KPI card ── */
function KpiCard({
  label, value, unit = 'ر.س', icon: Icon, iconColor, iconBg,
  badge, loading, delay = 0,
}: {
  label: string; value?: string | number; unit?: string;
  icon: React.ElementType; iconColor: string; iconBg: string;
  badge?: React.ReactNode; loading?: boolean; delay?: number;
}) {
  return (
    <div
      className="rounded-2xl p-5 flex flex-col gap-3 animate-fade-up"
      style={{
        background: 'rgba(15,18,40,0.75)',
        border: '1px solid rgba(255,255,255,0.07)',
        backdropFilter: 'blur(20px)',
        animationDelay: `${delay}ms`,
      }}
    >
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.35)' }}>
          {label}
        </p>
        <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: iconBg }}>
          <Icon className="w-4.5 h-4.5" style={{ color: iconColor }} />
        </div>
      </div>

      {loading ? (
        <Skeleton className="h-9 w-28 bg-white/10 rounded-lg" />
      ) : (
        <div>
          <p
            className="text-3xl font-black tabular-nums"
            style={{ fontFamily: "'Space Grotesk', sans-serif", color: '#fff' }}
          >
            {typeof value === 'number' ? value.toLocaleString('ar-SA') : (value ?? '—')}
            {unit && (
              <span className="text-sm font-semibold ml-1.5" style={{ color: 'rgba(255,255,255,0.35)' }}>
                {unit}
              </span>
            )}
          </p>
          {badge && <div className="mt-2">{badge}</div>}
        </div>
      )}
    </div>
  );
}

/* ── quick action button ── */
function QuickAction({ icon: Icon, label, href, color }: {
  icon: React.ElementType; label: string; href: string; color: string;
}) {
  return (
    <Link href={href}>
      <div
        className="flex flex-col items-center gap-2 cursor-pointer group"
      >
        <div
          className="w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-200 group-hover:scale-110"
          style={{ background: `${color}18`, border: `1px solid ${color}30` }}
        >
          <Icon className="w-5 h-5" style={{ color }} />
        </div>
        <span className="text-[11px] font-medium text-center" style={{ color: 'rgba(255,255,255,0.5)' }}>
          {label}
        </span>
      </div>
    </Link>
  );
}

export default function Dashboard() {
  const profile = useProfile();
  const firstName = profile.name?.split(' ')[0] ?? 'مستخدم';

  const { data: summary, isLoading: loadingSummary } = useGetDashboardSummary();
  const { data: recentActivity, isLoading: loadingActivity } = useGetRecentActivity();
  const { data: spendStats, isLoading: loadingStats } = useGetTransactionsByCategory();
  const { data: trendData, isLoading: loadingTrend } = useGetMonthlyTrend();

  const score = 78;
  const scoreColor = score >= 80 ? '#10B981' : score >= 60 ? '#8B5CF6' : '#F59E0B';

  const circumference = 2 * Math.PI * 54;
  const dashOffset = circumference - (score / 100) * circumference;

  const netSavings = useMemo(() => {
    if (!summary) return null;
    return (summary.monthlyIncome ?? 0) - (summary.monthlyExpenses ?? 0);
  }, [summary]);

  return (
    <div className="space-y-6 pb-24 md:pb-8 pt-2 px-1 md:px-0 max-w-6xl mx-auto" dir="rtl">

      {/* ══════════════════════════════════════
          HEADER
      ══════════════════════════════════════ */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-up">
        <div>
          <p className="text-sm font-medium mb-1" style={{ color: 'rgba(255,255,255,0.4)' }}>
            مرحباً بك في وعي 👋
          </p>
          <h1 className="text-2xl md:text-3xl font-black text-white">
            مرحباً،{' '}
            <span
              style={{
                background: 'linear-gradient(135deg,#A78BFA 0%,#34D399 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              {firstName}
            </span>
          </h1>
          <p className="text-sm mt-1" style={{ color: 'rgba(255,255,255,0.4)' }}>
            نظرة شاملة على ثروتك اليوم
          </p>
        </div>

        {/* Streak pill */}
        <div
          className="flex items-center gap-2.5 px-4 py-2.5 rounded-full self-start sm:self-auto"
          style={{
            background: 'rgba(249,115,22,0.12)',
            border: '1px solid rgba(249,115,22,0.25)',
          }}
        >
          <Flame className="w-4 h-4 text-orange-400" />
          <span className="text-sm font-bold" style={{ color: 'rgba(255,255,255,0.85)' }}>
            شعلة الادخار:{' '}
            <span className="text-orange-400">{summary?.streak ?? 0}</span>{' '}
            أيام
          </span>
        </div>
      </div>

      {/* ══════════════════════════════════════
          KPI ROW
      ══════════════════════════════════════ */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          label="الرصيد الكلي"
          value={summary?.totalBalance}
          icon={Wallet}
          iconColor="#8B5CF6"
          iconBg="rgba(139,92,246,0.18)"
          badge={<Badge up label="+2.5% هذا الشهر" />}
          loading={loadingSummary}
          delay={0}
        />
        <KpiCard
          label="دخل الشهر"
          value={summary?.monthlyIncome}
          icon={ArrowUpRight}
          iconColor="#10B981"
          iconBg="rgba(16,185,129,0.18)"
          badge={<Badge up label="مقارنة بالسابق" />}
          loading={loadingSummary}
          delay={60}
        />
        <KpiCard
          label="مصروفات الشهر"
          value={summary?.monthlyExpenses}
          icon={ArrowDownRight}
          iconColor="#EF4444"
          iconBg="rgba(239,68,68,0.15)"
          badge={<Badge up={false} label="-1.2% الشهر الماضي" />}
          loading={loadingSummary}
          delay={120}
        />
        <KpiCard
          label="نسبة الادخار"
          value={summary?.savingsRate}
          unit="%"
          icon={TrendingUp}
          iconColor="#F59E0B"
          iconBg="rgba(245,158,11,0.18)"
          badge={<span className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>من إجمالي الدخل</span>}
          loading={loadingSummary}
          delay={180}
        />
      </div>

      {/* ══════════════════════════════════════
          QUICK ACTIONS
      ══════════════════════════════════════ */}
      <div
        className="rounded-2xl p-5 animate-fade-up"
        style={{
          background: 'rgba(15,18,40,0.75)',
          border: '1px solid rgba(255,255,255,0.07)',
          backdropFilter: 'blur(20px)',
          animationDelay: '220ms',
        }}
      >
        <p className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: 'rgba(255,255,255,0.3)' }}>
          وصول سريع
        </p>
        <div className="grid grid-cols-5 gap-2">
          <QuickAction icon={ArrowRightLeft} label="المعاملات"  href="/transactions"  color="#8B5CF6" />
          <QuickAction icon={Target}         label="الأهداف"     href="/goals"          color="#10B981" />
          <QuickAction icon={Bot}            label="مساعد AI"   href="/ai-assistant"   color="#3B82F6" />
          <QuickAction icon={BarChart3}      label="التحليلات"  href="/analytics"      color="#F59E0B" />
          <QuickAction icon={Shield}         label="الطوارئ"    href="/emergency-fund" color="#EC4899" />
        </div>
      </div>

      {/* ══════════════════════════════════════
          CHARTS ROW
      ══════════════════════════════════════ */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

        {/* ── Wealth trend ── */}
        <div
          className="lg:col-span-2 rounded-2xl p-6 animate-fade-up"
          style={{
            background: 'rgba(15,18,40,0.75)',
            border: '1px solid rgba(255,255,255,0.07)',
            backdropFilter: 'blur(20px)',
            animationDelay: '260ms',
          }}
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-sm font-bold text-white">نمو الثروة</h2>
            <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: 'rgba(139,92,246,0.15)', color: '#a78bfa' }}>
              آخر 6 أشهر
            </span>
          </div>
          <div className="h-[200px]">
            {loadingTrend ? (
              <Skeleton className="h-full w-full bg-white/10 rounded-xl" />
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData ?? []} margin={{ top: 5, right: 5, left: -30, bottom: 0 }}>
                  <defs>
                    <linearGradient id="wealthGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%"   stopColor="#8B5CF6" stopOpacity={0.35} />
                      <stop offset="100%" stopColor="#8B5CF6" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%"   stopColor="#10B981" stopOpacity={0.2} />
                      <stop offset="100%" stopColor="#10B981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis
                    dataKey="month"
                    tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 11 }}
                    tickLine={false} axisLine={false}
                  />
                  <YAxis
                    tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10, fontFamily: 'Space Grotesk' }}
                    tickLine={false} axisLine={false}
                    tickFormatter={v => v >= 1000 ? `${(v/1000).toFixed(0)}k` : v}
                  />
                  <Tooltip
                    contentStyle={{
                      background: 'rgba(5,9,31,0.95)',
                      border: '1px solid rgba(139,92,246,0.3)',
                      borderRadius: '12px', color: '#fff',
                      fontFamily: 'Space Grotesk',
                    }}
                    formatter={(v: number) => [`${v.toLocaleString('ar-SA')} ر.س`]}
                  />
                  <Area type="monotone" dataKey="income"  stroke="#10B981" strokeWidth={1.5} fill="url(#incomeGrad)" dot={false} />
                  <Area type="monotone" dataKey="expenses" stroke="#8B5CF6" strokeWidth={2}   fill="url(#wealthGrad)" dot={false} />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* ── Health Score ── */}
        <div
          className="rounded-2xl p-6 flex flex-col items-center justify-center animate-fade-up"
          style={{
            background: 'rgba(15,18,40,0.75)',
            border: '1px solid rgba(255,255,255,0.07)',
            backdropFilter: 'blur(20px)',
            animationDelay: '300ms',
          }}
        >
          <p className="text-xs font-bold uppercase tracking-widest mb-5 self-start" style={{ color: 'rgba(255,255,255,0.3)' }}>
            المؤشر المالي
          </p>

          {/* SVG ring gauge */}
          <div className="relative flex items-center justify-center" style={{ width: 140, height: 140 }}>
            <svg width="140" height="140" viewBox="0 0 140 140" style={{ transform: 'rotate(-90deg)' }}>
              {/* track */}
              <circle cx="70" cy="70" r="54" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="12" />
              {/* progress */}
              <circle
                cx="70" cy="70" r="54"
                fill="none"
                stroke={scoreColor}
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                style={{ transition: 'stroke-dashoffset 1s ease', filter: `drop-shadow(0 0 8px ${scoreColor}80)` }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span
                className="text-4xl font-black"
                style={{ fontFamily: "'Space Grotesk', sans-serif", color: scoreColor }}
              >
                {score}
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-widest mt-0.5" style={{ color: 'rgba(255,255,255,0.35)' }}>
                / 100
              </span>
            </div>
          </div>

          <p className="text-sm font-bold text-white mt-4 mb-1">صحة مالية جيدة</p>
          <p className="text-xs text-center" style={{ color: 'rgba(255,255,255,0.4)' }}>
            استمر في الادخار لترتفع للممتازة
          </p>

          {/* mini sub-scores */}
          <div className="w-full mt-5 space-y-2">
            {[
              { label: 'الادخار', val: 82, color: '#10B981' },
              { label: 'الإنفاق', val: 71, color: '#F59E0B' },
              { label: 'الأهداف', val: 65, color: '#8B5CF6' },
            ].map(r => (
              <div key={r.label} className="flex items-center gap-2">
                <span className="text-[11px] w-12 text-right flex-shrink-0" style={{ color: 'rgba(255,255,255,0.45)' }}>{r.label}</span>
                <div className="flex-1 h-1.5 rounded-full" style={{ background: 'rgba(255,255,255,0.07)' }}>
                  <div className="h-1.5 rounded-full" style={{ width: `${r.val}%`, background: r.color }} />
                </div>
                <span className="text-[11px] w-6 text-left flex-shrink-0" style={{ color: 'rgba(255,255,255,0.45)', fontFamily: 'Space Grotesk' }}>
                  {r.val}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════
          BOTTOM ROW
      ══════════════════════════════════════ */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">

        {/* ── Recent Activity (3/5) ── */}
        <div
          className="lg:col-span-3 rounded-2xl p-6 flex flex-col animate-fade-up"
          style={{
            background: 'rgba(15,18,40,0.75)',
            border: '1px solid rgba(255,255,255,0.07)',
            backdropFilter: 'blur(20px)',
            animationDelay: '340ms',
          }}
        >
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-sm font-bold text-white">أحدث العمليات</h2>
            <Link href="/transactions">
              <span className="flex items-center gap-1 text-xs font-semibold cursor-pointer" style={{ color: '#a78bfa' }}>
                عرض الكل <ChevronLeft className="w-3.5 h-3.5" />
              </span>
            </Link>
          </div>

          <div className="space-y-1 flex-1">
            {loadingActivity ? (
              Array(5).fill(0).map((_, i) => (
                <Skeleton key={i} className="h-14 w-full bg-white/10 rounded-xl mb-2" />
              ))
            ) : !recentActivity?.length ? (
              <div className="flex flex-col items-center justify-center py-10 text-center">
                <Activity className="w-10 h-10 mb-3" style={{ color: 'rgba(255,255,255,0.12)' }} />
                <p className="text-sm" style={{ color: 'rgba(255,255,255,0.3)' }}>لا توجد نشاطات حديثة</p>
              </div>
            ) : (
              recentActivity.slice(0, 5).map((act, i) => {
                const amount = act.amount ?? 0;
                const isIncome = amount > 0;
                return (
                  <div
                    key={i}
                    className="flex items-center justify-between px-3 py-3 rounded-xl transition-all"
                    style={{ borderBottom: i < 4 ? '1px solid rgba(255,255,255,0.04)' : 'none' }}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{
                          background: isIncome ? 'rgba(16,185,129,0.12)' : 'rgba(139,92,246,0.12)',
                        }}
                      >
                        {isIncome
                          ? <ArrowUpRight className="w-4 h-4" style={{ color: '#10B981' }} />
                          : <ArrowDownRight className="w-4 h-4" style={{ color: '#8B5CF6' }} />
                        }
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white leading-tight">{act.description}</p>
                        <p className="text-[11px] mt-0.5" style={{ color: 'rgba(255,255,255,0.35)' }}>
                          {new Date(act.date).toLocaleDateString('ar-SA', { day: 'numeric', month: 'short' })}
                        </p>
                      </div>
                    </div>
                    <span
                      className="font-black text-sm tabular-nums"
                      style={{
                        fontFamily: "'Space Grotesk', sans-serif",
                        color: isIncome ? '#10B981' : '#ef4444',
                      }}
                    >
                      {isIncome ? '+' : ''}{amount.toLocaleString('ar-SA')}
                    </span>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* ── Spend Breakdown (2/5) ── */}
        <div
          className="lg:col-span-2 rounded-2xl p-6 flex flex-col animate-fade-up"
          style={{
            background: 'rgba(15,18,40,0.75)',
            border: '1px solid rgba(255,255,255,0.07)',
            backdropFilter: 'blur(20px)',
            animationDelay: '380ms',
          }}
        >
          <h2 className="text-sm font-bold text-white mb-4">تحليل المصروفات</h2>

          {loadingStats ? (
            <div className="flex-1 flex items-center justify-center">
              <Skeleton className="h-36 w-36 rounded-full bg-white/10" />
            </div>
          ) : !spendStats?.length ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-6">
              <TrendingUp className="w-10 h-10 mb-3" style={{ color: 'rgba(255,255,255,0.1)' }} />
              <p className="text-sm" style={{ color: 'rgba(255,255,255,0.3)' }}>لا توجد بيانات</p>
            </div>
          ) : (
            <>
              <div className="flex-1 min-h-[160px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Tooltip
                      contentStyle={{
                        background: 'rgba(5,9,31,0.95)',
                        border: '1px solid rgba(139,92,246,0.3)',
                        borderRadius: '12px', color: '#fff',
                      }}
                      formatter={(v: number) => [`${v.toLocaleString('ar-SA')} ر.س`]}
                    />
                    <Pie
                      data={spendStats}
                      cx="50%" cy="50%"
                      innerRadius={48} outerRadius={72}
                      paddingAngle={4}
                      dataKey="total"
                      stroke="none"
                    >
                      {spendStats.map((_, idx) => (
                        <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="space-y-2 mt-2">
                {spendStats.slice(0, 5).map((entry, idx) => (
                  <div key={idx} className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: COLORS[idx % COLORS.length] }} />
                      <span className="text-xs truncate" style={{ color: 'rgba(255,255,255,0.6)' }}>{entry.category}</span>
                    </div>
                    <span className="text-xs font-bold flex-shrink-0" style={{ fontFamily: "'Space Grotesk', sans-serif", color: 'rgba(255,255,255,0.7)' }}>
                      {entry.total.toLocaleString('ar-SA')}
                    </span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* ══════════════════════════════════════
          NET SAVINGS BANNER
      ══════════════════════════════════════ */}
      {!loadingSummary && netSavings !== null && (
        <div
          className="rounded-2xl p-5 flex items-center justify-between animate-fade-up"
          style={{
            background: 'linear-gradient(135deg, rgba(139,92,246,0.15) 0%, rgba(16,185,129,0.1) 100%)',
            border: '1px solid rgba(139,92,246,0.2)',
            animationDelay: '420ms',
          }}
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: 'rgba(255,255,255,0.4)' }}>
              صافي الادخار هذا الشهر
            </p>
            <p
              className="text-2xl font-black"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                color: netSavings >= 0 ? '#10B981' : '#ef4444',
              }}
            >
              {netSavings >= 0 ? '+' : ''}{netSavings.toLocaleString('ar-SA')} ر.س
            </p>
          </div>
          <Link href="/analytics">
            <button
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all hover:scale-105"
              style={{
                background: 'rgba(139,92,246,0.2)',
                border: '1px solid rgba(139,92,246,0.35)',
                color: '#c4b5fd',
              }}
            >
              عرض التحليلات
              <ChevronLeft className="w-4 h-4" />
            </button>
          </Link>
        </div>
      )}
    </div>
  );
}
