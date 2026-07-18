import { useState } from "react";
import { useSimulateInvestment, InvestmentSimulationInputType } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { TrendingUp, Calculator, ShieldAlert, ShieldCheck } from "lucide-react";

const simSchema = z.object({
  initialAmount: z.coerce.number().min(0),
  monthlyContribution: z.coerce.number().min(0),
  annualReturnRate: z.coerce.number().min(0).max(100),
  years: z.coerce.number().min(1).max(50),
  type: z.enum(["stocks", "bonds", "realEstate", "mixed", "savings"] as const),
});

export default function Investments() {
  const simulateMutation = useSimulateInvestment();

  const form = useForm<z.infer<typeof simSchema>>({
    resolver: zodResolver(simSchema),
    defaultValues: {
      initialAmount: 10000,
      monthlyContribution: 1000,
      annualReturnRate: 8,
      years: 10,
      type: "stocks"
    }
  });

  const onSubmit = (values: z.infer<typeof simSchema>) => {
    simulateMutation.mutate({ data: values });
  };

  const result = simulateMutation.data;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h2 className="text-3xl font-black tracking-tight">المحاكاة الاستثمارية</h2>
        <p className="text-muted-foreground mt-1">اكتشف كيف يمكن لأموالك أن تنمو مع مرور الوقت.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <Card className="border-none shadow-xl shadow-primary/5 sticky top-24">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="w-5 h-5 text-primary" />
                معطيات المحاكاة
              </CardTitle>
              <CardDescription>أدخل تفاصيل استثمارك المتوقع</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="initialAmount"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-bold">المبلغ المبدئي (﷼)</FormLabel>
                        <FormControl><Input type="number" {...field} className="font-mono text-lg" /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="monthlyContribution"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-bold">المساهمة الشهرية (﷼)</FormLabel>
                        <FormControl><Input type="number" {...field} className="font-mono text-lg" /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="annualReturnRate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-bold">العائد السنوي المتوقع (%)</FormLabel>
                        <FormControl><Input type="number" step="0.1" {...field} className="font-mono text-lg" /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="years"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-bold">المدة (سنوات)</FormLabel>
                        <FormControl><Input type="number" {...field} className="font-mono text-lg" /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="type"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-bold">نوع الاستثمار (تقريبي)</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl><SelectTrigger><SelectValue placeholder="اختر" /></SelectTrigger></FormControl>
                          <SelectContent>
                            <SelectItem value="stocks">أسهم (عالي المخاطر)</SelectItem>
                            <SelectItem value="bonds">سندات/صكوك (منخفض المخاطر)</SelectItem>
                            <SelectItem value="realEstate">عقارات (متوسط المخاطر)</SelectItem>
                            <SelectItem value="mixed">محفظة متنوعة</SelectItem>
                            <SelectItem value="savings">حساب ادخار</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full font-bold text-lg h-12 mt-4 shadow-lg shadow-primary/30" disabled={simulateMutation.isPending}>
                    {simulateMutation.isPending ? "جاري الحساب..." : "احسب العوائد"}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2 space-y-6">
          {result ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Card className="border-none shadow-md bg-gradient-to-br from-primary/10 to-transparent">
                  <CardContent className="p-6">
                    <p className="text-sm font-bold text-primary mb-2">القيمة النهائية المتوقعة</p>
                    <p className="text-3xl font-black">{Math.round(result.finalAmount).toLocaleString('ar-SA')} ﷼</p>
                  </CardContent>
                </Card>
                <Card className="border-none shadow-md">
                  <CardContent className="p-6">
                    <p className="text-sm font-bold text-muted-foreground mb-2">إجمالي مساهماتك</p>
                    <p className="text-2xl font-black">{Math.round(result.totalContributed).toLocaleString('ar-SA')} ﷼</p>
                  </CardContent>
                </Card>
                <Card className="border-none shadow-md bg-gradient-to-br from-secondary/10 to-transparent">
                  <CardContent className="p-6">
                    <p className="text-sm font-bold text-secondary mb-2">إجمالي الأرباح</p>
                    <p className="text-2xl font-black">+{Math.round(result.totalReturns).toLocaleString('ar-SA')} ﷼</p>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-none shadow-xl shadow-primary/5">
                <CardHeader>
                  <CardTitle className="font-black text-xl">مسار النمو عبر السنوات</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-[400px] w-full" dir="ltr">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={result.yearlyBreakdown} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                        <XAxis dataKey="year" stroke="hsl(var(--muted-foreground))" fontSize={12} tickFormatter={(val) => `سنة ${val}`} />
                        <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickFormatter={(val) => `${(val/1000)}k`} width={60} />
                        <Tooltip 
                          contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '12px', border: '1px solid hsl(var(--border))' }}
                          formatter={(value: number) => [`${Math.round(value).toLocaleString('ar-SA')} ﷼`, ""]}
                          labelFormatter={(label) => `السنة ${label}`}
                        />
                        <Legend />
                        <Line type="monotone" dataKey="balance" name="القيمة الإجمالية" stroke="hsl(var(--primary))" strokeWidth={4} dot={false} />
                        <Line type="monotone" dataKey="contributions" name="إجمالي المساهمات" stroke="hsl(var(--muted-foreground))" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              {result.riskLevel && (
                <div className={`p-4 rounded-xl flex items-start gap-3 ${
                  result.riskLevel === 'high' ? 'bg-destructive/10 text-destructive' :
                  result.riskLevel === 'medium' ? 'bg-orange-500/10 text-orange-600' :
                  'bg-secondary/10 text-secondary'
                }`}>
                  {result.riskLevel === 'high' ? <ShieldAlert className="w-6 h-6 shrink-0" /> : <ShieldCheck className="w-6 h-6 shrink-0" />}
                  <div>
                    <h4 className="font-bold">مستوى المخاطرة: {
                      result.riskLevel === 'high' ? 'عالي' :
                      result.riskLevel === 'medium' ? 'متوسط' : 'منخفض'
                    }</h4>
                    <p className="text-sm mt-1 opacity-90">
                      تعتمد هذه المحاكاة على عوائد تاريخية وتقريبية. الاستثمار ينطوي على مخاطر، والقيمة النهائية قد تختلف صعوداً أو هبوطاً.
                    </p>
                  </div>
                </div>
              )}
            </>
          ) : (
            <Card className="h-full border-dashed border-2 bg-transparent shadow-none min-h-[500px]">
              <CardContent className="flex flex-col items-center justify-center h-full text-center text-muted-foreground p-12">
                <div className="w-24 h-24 bg-accent rounded-full flex items-center justify-center mb-6">
                  <TrendingUp className="w-12 h-12 text-primary opacity-50" />
                </div>
                <h3 className="text-xl font-black mb-2 text-foreground">جاهز لتخطيط مستقبلك؟</h3>
                <p className="max-w-md">
                  أدخل تفاصيل استثمارك في النموذج لترى كيف يمكن لأموالك أن تنمو مع مرور الوقت بفضل قوة العائد التراكمي.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}