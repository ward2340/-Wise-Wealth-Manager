import { useGetSavingsRate, useGetNetWorth, useGetMonthlyTrend } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { ArrowUpRight, TrendingUp, PieChart as PieChartIcon } from "lucide-react";

export default function Analytics() {
  const { data: savingsRate, isLoading: loadSavings } = useGetSavingsRate();
  const { data: netWorth, isLoading: loadNetWorth } = useGetNetWorth();
  const { data: trends, isLoading: loadTrends } = useGetMonthlyTrend();

  const isLoading = loadSavings || loadNetWorth || loadTrends;

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-32 w-full rounded-2xl" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Skeleton className="h-[400px] rounded-2xl" />
          <Skeleton className="h-[400px] rounded-2xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h2 className="text-3xl font-black tracking-tight">التحليلات المالية</h2>
        <p className="text-muted-foreground mt-1">نظرة عميقة على أدائك المالي واتجاهات ثروتك.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-none shadow-xl shadow-primary/5 bg-gradient-to-br from-card to-primary/5">
          <CardContent className="p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-bold text-muted-foreground">صافي الثروة</p>
                <h3 className="text-2xl font-black">{netWorth?.current?.toLocaleString('ar-SA')} ﷼</h3>
              </div>
            </div>
            <div className="text-sm font-bold text-secondary flex items-center gap-1">
              <ArrowUpRight className="w-4 h-4" />
              +{netWorth?.growth}% نمو سنوي
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-xl shadow-secondary/5 bg-gradient-to-br from-card to-secondary/5">
          <CardContent className="p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-secondary/10 text-secondary rounded-xl flex items-center justify-center">
                <PieChartIcon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-bold text-muted-foreground">معدل الادخار الحالي</p>
                <h3 className="text-2xl font-black">{savingsRate?.currentRate}%</h3>
              </div>
            </div>
            <div className="text-sm font-bold text-muted-foreground">
              المتوسط: {savingsRate?.averageRate}%
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-xl shadow-accent/50 bg-gradient-to-br from-card to-accent">
          <CardContent className="p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-background text-foreground rounded-xl flex items-center justify-center shadow-sm">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-bold text-muted-foreground">أفضل شهر توفير</p>
                <h3 className="text-2xl font-black">
                  {savingsRate?.monthlyData && savingsRate.monthlyData.length > 0 
                    ? [...savingsRate.monthlyData].sort((a,b) => b.rate - a.rate)[0].month 
                    : '-'}
                </h3>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="border-none shadow-xl shadow-primary/5">
          <CardHeader>
            <CardTitle className="font-black text-xl">نمو صافي الثروة</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[350px] w-full" dir="ltr">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={netWorth?.monthlyData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="netWorthColor" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                  <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `${val/1000}k`} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '12px', border: '1px solid hsl(var(--border))' }}
                  />
                  <Area type="monotone" dataKey="value" stroke="hsl(var(--primary))" strokeWidth={4} fillOpacity={1} fill="url(#netWorthColor)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-xl shadow-primary/5">
          <CardHeader>
            <CardTitle className="font-black text-xl">الدخل مقابل المصروفات</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[350px] w-full" dir="ltr">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={trends} margin={{ top: 10, right: 30, left: 0, bottom: 0 }} barGap={2}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                  <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `${val/1000}k`} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '12px', border: '1px solid hsl(var(--border))' }}
                    cursor={{fill: 'hsl(var(--accent))'}}
                  />
                  <Legend />
                  <Bar dataKey="income" name="الدخل" fill="hsl(var(--secondary))" radius={[4, 4, 0, 0]} maxBarSize={40} />
                  <Bar dataKey="expenses" name="المصروفات" fill="hsl(var(--destructive))" radius={[4, 4, 0, 0]} maxBarSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-xl shadow-primary/5 lg:col-span-2">
          <CardHeader>
            <CardTitle className="font-black text-xl">معدل الادخار الشهري (%)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full" dir="ltr">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={savingsRate?.monthlyData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                  <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '12px', border: '1px solid hsl(var(--border))' }}
                  />
                  <Line type="monotone" dataKey="rate" name="نسبة التوفير (%)" stroke="hsl(var(--chart-3))" strokeWidth={4} dot={{ r: 6, fill: 'hsl(var(--chart-3))', strokeWidth: 2, stroke: 'hsl(var(--card))' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}