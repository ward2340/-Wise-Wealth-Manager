import { useState } from "react";
import { useListBudgets, getListBudgetsQueryKey, useCreateBudget } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Plus, Wallet, AlertCircle } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useQueryClient } from "@tanstack/react-query";

const budgetSchema = z.object({
  category: z.string().min(2, "الفئة مطلوبة"),
  limit: z.coerce.number().positive("الحد يجب أن يكون أكبر من 0"),
  period: z.enum(["monthly", "weekly", "yearly"]),
  color: z.string().min(4, "اللون مطلوب"),
});

export default function Budget() {
  const [isOpen, setIsOpen] = useState(false);
  const queryClient = useQueryClient();
  
  const { data: budgets, isLoading } = useListBudgets();
  const createMutation = useCreateBudget();

  const form = useForm<z.infer<typeof budgetSchema>>({
    resolver: zodResolver(budgetSchema),
    defaultValues: { category: "", limit: 0, period: "monthly", color: "#7c3aed" }
  });

  const onSubmit = (values: z.infer<typeof budgetSchema>) => {
    createMutation.mutate(
      { data: values },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListBudgetsQueryKey() });
          setIsOpen(false);
          form.reset();
        }
      }
    );
  };

  const totalLimit = budgets?.reduce((acc, b) => acc + b.limit, 0) || 0;
  const totalSpent = budgets?.reduce((acc, b) => acc + b.spent, 0) || 0;
  const totalProgress = totalLimit > 0 ? Math.min(100, (totalSpent / totalLimit) * 100) : 0;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-black tracking-tight">الميزانية</h2>
          <p className="text-muted-foreground mt-1">راقب إنفاقك وحافظ على ميزانيتك.</p>
        </div>
        
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button size="lg" className="rounded-full font-bold shadow-lg shadow-primary/30">
              <Plus className="w-5 h-5 ml-2" />
              إضافة ميزانية جديدة
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="font-black text-2xl">ميزانية جديدة</DialogTitle>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-4">
                <FormField
                  control={form.control}
                  name="category"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>الفئة</FormLabel>
                      <FormControl><Input placeholder="مثال: تسوق، مطاعم" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="limit"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>الحد الأقصى</FormLabel>
                      <FormControl><Input type="number" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="period"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>الفترة</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="اختر الفترة" /></SelectTrigger></FormControl>
                        <SelectContent>
                          <SelectItem value="monthly">شهري</SelectItem>
                          <SelectItem value="weekly">أسبوعي</SelectItem>
                          <SelectItem value="yearly">سنوي</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <DialogFooter className="pt-4">
                  <Button type="submit" disabled={createMutation.isPending} className="w-full font-bold">
                    {createMutation.isPending ? "جاري الحفظ..." : "حفظ الميزانية"}
                  </Button>
                </DialogFooter>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="border-none shadow-xl shadow-primary/5 bg-gradient-to-br from-card to-accent/30">
        <CardContent className="p-8">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="w-48 h-48 rounded-full border-[12px] border-accent flex items-center justify-center relative shadow-inner">
              <div 
                className="absolute inset-[-12px] rounded-full border-[12px] border-primary transition-all duration-1000 ease-out"
                style={{ clipPath: `polygon(0 0, 100% 0, 100% ${totalProgress}%, 0 ${totalProgress}%)` }}
              />
              <div className="text-center">
                <p className="text-4xl font-black">{Math.round(totalProgress)}%</p>
                <p className="text-xs font-bold text-muted-foreground mt-1">مستهلك</p>
              </div>
            </div>
            <div className="flex-1 w-full space-y-6">
              <div>
                <h3 className="text-xl font-bold">نظرة عامة على الميزانية</h3>
                <p className="text-muted-foreground text-sm">مجموع الميزانيات المحددة للشهر الحالي</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-background rounded-2xl p-4 shadow-sm">
                  <p className="text-sm font-bold text-muted-foreground mb-1">المصروف</p>
                  <p className="text-2xl font-black">{totalSpent.toLocaleString('ar-SA')} ﷼</p>
                </div>
                <div className="bg-background rounded-2xl p-4 shadow-sm">
                  <p className="text-sm font-bold text-muted-foreground mb-1">الحد الكلي</p>
                  <p className="text-2xl font-black">{totalLimit.toLocaleString('ar-SA')} ﷼</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {isLoading ? (
          Array(4).fill(0).map((_, i) => <Skeleton key={i} className="h-40 rounded-2xl" />)
        ) : budgets?.map(budget => {
          const progress = Math.min(100, Math.round((budget.spent / budget.limit) * 100));
          const isOver = progress >= 100;
          const isWarning = progress >= 80 && !isOver;

          return (
            <Card key={budget.id} className={`border-none shadow-lg transition-all duration-300 ${isOver ? 'shadow-destructive/20 ring-1 ring-destructive' : 'shadow-primary/5'}`}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${budget.color}20`, color: budget.color }}>
                      <Wallet className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">{budget.category}</h3>
                      <p className="text-xs text-muted-foreground font-medium capitalize">{budget.period}</p>
                    </div>
                  </div>
                  {isOver && (
                    <div className="flex items-center gap-1 text-destructive bg-destructive/10 px-2 py-1 rounded-md text-xs font-bold">
                      <AlertCircle className="w-3 h-3" /> تجاوزت الحد
                    </div>
                  )}
                  {isWarning && (
                    <div className="flex items-center gap-1 text-orange-500 bg-orange-500/10 px-2 py-1 rounded-md text-xs font-bold">
                      <AlertCircle className="w-3 h-3" /> اقتربت من الحد
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-bold text-muted-foreground">{budget.spent.toLocaleString('ar-SA')} ﷼</span>
                    <span className="font-bold text-muted-foreground">من {budget.limit.toLocaleString('ar-SA')} ﷼</span>
                  </div>
                  <Progress 
                    value={progress} 
                    className="h-3 bg-accent" 
                    style={{ '--primary': isOver ? 'var(--destructive)' : isWarning ? '24 98% 50%' : undefined } as any}
                  />
                  <p className="text-xs text-left font-bold" style={{ color: isOver ? 'hsl(var(--destructive))' : isWarning ? '#f97316' : 'hsl(var(--muted-foreground))' }}>
                    {progress}%
                  </p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}