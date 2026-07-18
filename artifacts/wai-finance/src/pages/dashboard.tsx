import { useGetDashboardSummary, useGetRecentActivity } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowDownRight, ArrowUpRight, Wallet, Target, Trophy, Flame } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from "recharts";

const data = [
  { name: "يناير", value: 4000 },
  { name: "فبراير", value: 3000 },
  { name: "مارس", value: 5000 },
  { name: "أبريل", value: 4500 },
  { name: "مايو", value: 6000 },
  { name: "يونيو", value: 5500 },
];

export default function Dashboard() {
  const { data: summary, isLoading: isSummaryLoading } = useGetDashboardSummary();
  const { data: activity, isLoading: isActivityLoading } = useGetRecentActivity();

  if (isSummaryLoading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map(i => <Skeleton key={i} className="h-32 w-full rounded-2xl" />)}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Skeleton className="h-[400px] lg:col-span-2 rounded-2xl" />
          <Skeleton className="h-[400px] rounded-2xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-black tracking-tight">مرحباً بعودتك! 👋</h2>
          <p className="text-muted-foreground mt-1">نظرة عامة على وضعك المالي اليوم.</p>
        </div>
        <div className="flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-2 rounded-full font-bold">
          <Flame className="w-5 h-5" />
          <span>{summary?.streak || 0} أيام متتالية</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-none shadow-xl shadow-primary/5 bg-gradient-to-br from-card to-primary/5">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-bold text-muted-foreground">الرصيد الكلي</CardTitle>
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Wallet className="w-5 h-5 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-black">{summary?.totalBalance?.toLocaleString("ar-SA")} ﷼</div>
            <p className="text-xs text-secondary font-bold flex items-center mt-2">
              <ArrowUpRight className="w-3 h-3 ml-1" />
              +2.5% عن الشهر الماضي
            </p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-xl shadow-secondary/5 bg-gradient-to-br from-card to-secondary/5">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-bold text-muted-foreground">دخل الشهر</CardTitle>
            <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center">
              <ArrowUpRight className="w-5 h-5 text-secondary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-black">{summary?.monthlyIncome?.toLocaleString("ar-SA")} ﷼</div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-xl shadow-destructive/5 bg-gradient-to-br from-card to-destructive/5">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-bold text-muted-foreground">مصروفات الشهر</CardTitle>
            <div className="w-10 h-10 rounded-full bg-destructive/10 flex items-center justify-center">
              <ArrowDownRight className="w-5 h-5 text-destructive" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-black">{summary?.monthlyExpenses?.toLocaleString("ar-SA")} ﷼</div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-xl shadow-accent/50 bg-gradient-to-br from-card to-accent">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-bold text-muted-foreground">نسبة الادخار</CardTitle>
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Target className="w-5 h-5 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-black">{summary?.savingsRate}%</div>
            <p className="text-xs text-secondary font-bold mt-2">معدل ممتاز!</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 border-none shadow-xl shadow-primary/5">
          <CardHeader>
            <CardTitle className="font-black text-xl">نمو الثروة</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full" dir="ltr">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                  <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}﷼`} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                    itemStyle={{ color: 'hsl(var(--foreground))', fontWeight: 'bold' }}
                  />
                  <Area type="monotone" dataKey="value" stroke="hsl(var(--primary))" strokeWidth={4} fillOpacity={1} fill="url(#colorValue)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-xl shadow-primary/5">
          <CardHeader>
            <CardTitle className="font-black text-xl">نشاط حديث</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {isActivityLoading ? (
              Array(4).fill(0).map((_, i) => <Skeleton key={i} className="h-16 w-full rounded-xl" />)
            ) : activity && activity.length > 0 ? (
              activity.slice(0, 5).map((item) => (
                <div key={item.id} className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                    item.type === 'transaction' && item.amount && item.amount < 0 ? 'bg-destructive/10 text-destructive' :
                    item.type === 'transaction' && item.amount && item.amount > 0 ? 'bg-secondary/10 text-secondary' :
                    item.type === 'goal' ? 'bg-primary/10 text-primary' : 'bg-accent text-accent-foreground'
                  }`}>
                    {item.type === 'transaction' ? (item.amount && item.amount > 0 ? <ArrowUpRight /> : <ArrowDownRight />) :
                     item.type === 'goal' ? <Target /> : <Trophy />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-sm truncate">{item.description}</p>
                    <p className="text-xs text-muted-foreground">{new Date(item.date).toLocaleDateString('ar-SA')}</p>
                  </div>
                  {item.amount && (
                    <div className={`font-black text-sm ${item.amount > 0 ? 'text-secondary' : 'text-foreground'}`}>
                      {item.amount > 0 ? '+' : ''}{item.amount.toLocaleString('ar-SA')} ﷼
                    </div>
                  )}
                </div>
              ))
            ) : (
              <div className="text-center text-muted-foreground py-8">لا يوجد نشاط حديث</div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
