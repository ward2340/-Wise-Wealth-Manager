import { useState } from "react";
import { useListGoals, getListGoalsQueryKey, useCreateGoal, useContributeToGoal } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Plus, Target, CheckCircle2, MoreHorizontal } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useQueryClient } from "@tanstack/react-query";

const goalSchema = z.object({
  title: z.string().min(2, "العنوان مطلوب"),
  targetAmount: z.coerce.number().positive("المبلغ المستهدف يجب أن يكون أكبر من 0"),
  category: z.enum(["emergency", "travel", "education", "home", "retirement", "other"]),
});

const contributeSchema = z.object({
  amount: z.coerce.number().positive("المبلغ يجب أن يكون أكبر من 0"),
});

export default function Goals() {
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [selectedGoalId, setSelectedGoalId] = useState<number | null>(null);
  const queryClient = useQueryClient();
  
  const { data: goals, isLoading } = useListGoals();
  const createMutation = useCreateGoal();
  const contributeMutation = useContributeToGoal();

  const addForm = useForm<z.infer<typeof goalSchema>>({
    resolver: zodResolver(goalSchema),
    defaultValues: { title: "", targetAmount: 0, category: "other" }
  });

  const contributeForm = useForm<z.infer<typeof contributeSchema>>({
    resolver: zodResolver(contributeSchema),
    defaultValues: { amount: 0 }
  });

  const onAddSubmit = (values: z.infer<typeof goalSchema>) => {
    createMutation.mutate(
      { data: { ...values, currentAmount: 0 } },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListGoalsQueryKey() });
          setIsAddOpen(false);
          addForm.reset();
        }
      }
    );
  };

  const onContributeSubmit = (values: z.infer<typeof contributeSchema>) => {
    if (!selectedGoalId) return;
    contributeMutation.mutate(
      { id: selectedGoalId, data: values },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListGoalsQueryKey() });
          setSelectedGoalId(null);
          contributeForm.reset();
        }
      }
    );
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-black tracking-tight">الأهداف المالية</h2>
          <p className="text-muted-foreground mt-1">خطط لمستقبلك وحقق طموحاتك.</p>
        </div>
        
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <Button size="lg" className="rounded-full font-bold shadow-lg shadow-primary/30">
              <Plus className="w-5 h-5 ml-2" />
              إضافة هدف جديد
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="font-black text-2xl">هدف جديد</DialogTitle>
            </DialogHeader>
            <Form {...addForm}>
              <form onSubmit={addForm.handleSubmit(onAddSubmit)} className="space-y-4 pt-4">
                <FormField
                  control={addForm.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>اسم الهدف</FormLabel>
                      <FormControl><Input placeholder="مثال: سيارة جديدة" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={addForm.control}
                  name="targetAmount"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>المبلغ المستهدف</FormLabel>
                      <FormControl><Input type="number" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={addForm.control}
                  name="category"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>الفئة</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="اختر الفئة" /></SelectTrigger></FormControl>
                        <SelectContent>
                          <SelectItem value="emergency">طوارئ</SelectItem>
                          <SelectItem value="travel">سفر</SelectItem>
                          <SelectItem value="education">تعليم</SelectItem>
                          <SelectItem value="home">منزل</SelectItem>
                          <SelectItem value="retirement">تقاعد</SelectItem>
                          <SelectItem value="other">أخرى</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <DialogFooter className="pt-4">
                  <Button type="submit" disabled={createMutation.isPending} className="w-full font-bold">
                    {createMutation.isPending ? "جاري الحفظ..." : "حفظ الهدف"}
                  </Button>
                </DialogFooter>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {isLoading ? (
          Array(3).fill(0).map((_, i) => <Skeleton key={i} className="h-64 rounded-2xl" />)
        ) : goals?.map(goal => {
          const progress = Math.min(100, Math.round((goal.currentAmount / goal.targetAmount) * 100));
          const isCompleted = progress >= 100;

          return (
            <Card key={goal.id} className="border-none shadow-xl shadow-primary/5 overflow-hidden group">
              <CardHeader className="pb-2 flex flex-row items-start justify-between relative">
                <div className={`absolute top-0 right-0 w-2 h-full ${isCompleted ? 'bg-secondary' : 'bg-primary'}`}></div>
                <div>
                  <CardTitle className="font-bold text-xl">{goal.title}</CardTitle>
                  <p className="text-sm text-muted-foreground mt-1 capitalize">{goal.category}</p>
                </div>
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${isCompleted ? 'bg-secondary/10 text-secondary' : 'bg-primary/10 text-primary'}`}>
                  {isCompleted ? <CheckCircle2 className="w-6 h-6" /> : <Target className="w-6 h-6" />}
                </div>
              </CardHeader>
              <CardContent className="pt-4 space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-bold text-muted-foreground">التقدم</span>
                    <span className="font-black">{progress}%</span>
                  </div>
                  <Progress value={progress} className={`h-3 ${isCompleted ? '[&>div]:bg-secondary' : '[&>div]:bg-primary'}`} />
                </div>
                
                <div className="flex justify-between items-end pt-2">
                  <div>
                    <p className="text-xs text-muted-foreground font-bold mb-1">الرصيد الحالي</p>
                    <p className="text-xl font-black">{goal.currentAmount.toLocaleString('ar-SA')} ﷼</p>
                  </div>
                  <div className="text-left">
                    <p className="text-xs text-muted-foreground font-bold mb-1">الهدف</p>
                    <p className="text-sm font-bold">{goal.targetAmount.toLocaleString('ar-SA')} ﷼</p>
                  </div>
                </div>

                {!isCompleted && (
                  <Dialog open={selectedGoalId === goal.id} onOpenChange={(open) => !open && setSelectedGoalId(null)}>
                    <DialogTrigger asChild>
                      <Button variant="outline" className="w-full mt-4 rounded-xl border-border/50 hover:bg-primary/5 hover:text-primary" onClick={() => setSelectedGoalId(goal.id)}>
                        إضافة مبلغ
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>إضافة مبلغ لهدف: {goal.title}</DialogTitle>
                      </DialogHeader>
                      <Form {...contributeForm}>
                        <form onSubmit={contributeForm.handleSubmit(onContributeSubmit)} className="space-y-4">
                          <FormField
                            control={contributeForm.control}
                            name="amount"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>المبلغ</FormLabel>
                                <FormControl><Input type="number" {...field} /></FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <DialogFooter>
                            <Button type="submit" disabled={contributeMutation.isPending} className="w-full">
                              إضافة
                            </Button>
                          </DialogFooter>
                        </form>
                      </Form>
                    </DialogContent>
                  </Dialog>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}