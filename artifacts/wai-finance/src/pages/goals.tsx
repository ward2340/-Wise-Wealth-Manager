import React, { useState } from 'react';
import { 
  useListGoals, 
  useCreateGoal, 
  useContributeToGoal 
} from '@workspace/api-client-react';
import { Target, Plus, Trash2, TrendingUp, Calendar, AlertCircle } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { Skeleton } from '@/components/ui/skeleton';

export default function Goals() {
  const { data: goals, isLoading } = useListGoals();
  const createGoal = useCreateGoal();
  const contribute = useContributeToGoal();

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [contributeGoalId, setContributeGoalId] = useState<number | null>(null);

  const handleCreate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    createGoal.mutate({
      data: {
        title: formData.get('title') as string,
        description: formData.get('description') as string,
        targetAmount: Number(formData.get('targetAmount')),
        category: formData.get('category') as any,
        deadline: formData.get('deadline') as string,
      }
    }, {
      onSuccess: () => {
        toast.success('تم إنشاء الهدف بنجاح');
        setIsAddOpen(false);
      },
      onError: () => toast.error('حدث خطأ أثناء الإنشاء')
    });
  };

  const handleContribute = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!contributeGoalId) return;
    const amount = Number(new FormData(e.currentTarget).get('amount'));
    
    contribute.mutate({ id: contributeGoalId!, data: { amount } }, {
      onSuccess: () => {
        toast.success('تمت المساهمة بنجاح');
        setContributeGoalId(null);
      },
      onError: () => toast.error('حدث خطأ')
    });
  };

  const activeGoalsCount = goals?.filter(g => g.status === 'active').length || 0;
  const totalSaved = goals?.reduce((acc, g) => acc + g.currentAmount, 0) || 0;
  const totalTarget = goals?.reduce((acc, g) => acc + g.targetAmount, 0) || 1; // avoid /0
  const overallProgress = Math.round((totalSaved / totalTarget) * 100) || 0;

  const CircularProgress = ({ percent, color }: { percent: number, color: string }) => {
    const radius = 30;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (percent / 100) * circumference;
    
    return (
      <div className="relative flex items-center justify-center w-20 h-20">
        <svg className="w-full h-full transform -rotate-90">
          <circle cx="40" cy="40" r={radius} stroke="rgba(255,255,255,0.05)" strokeWidth="6" fill="transparent" />
          <circle 
            cx="40" cy="40" r={radius} 
            stroke={color} 
            strokeWidth="6" 
            fill="transparent" 
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        <span className="absolute text-sm font-data font-bold text-white">{percent}%</span>
      </div>
    );
  };

  const getCategoryTheme = (cat: string) => {
    const themes: Record<string, { color: string, border: string, bg: string }> = {
      'سيارة': { color: '#8B5CF6', border: 'border-t-purple-500', bg: 'bg-purple-500/10 text-purple-400' },
      'منزل': { color: '#10B981', border: 'border-t-emerald-500', bg: 'bg-emerald-500/10 text-emerald-400' },
      'زواج': { color: '#F59E0B', border: 'border-t-amber-500', bg: 'bg-amber-500/10 text-amber-400' },
      'سفر': { color: '#3B82F6', border: 'border-t-blue-500', bg: 'bg-blue-500/10 text-blue-400' },
      'طوارئ': { color: '#EF4444', border: 'border-t-red-500', bg: 'bg-red-500/10 text-red-400' },
    };
    return themes[cat] || { color: '#8B5CF6', border: 'border-t-purple-500', bg: 'bg-purple-500/10 text-purple-400' };
  };

  return (
    <div className="space-y-6 pb-20 md:pb-8 min-h-[100dvh] pt-4 px-4 md:px-8 max-w-7xl mx-auto">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 animate-fade-up">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">الأهداف المالية</h1>
          <p className="text-white/50">خطط لمستقبلك المالي وحقق أحلامك</p>
        </div>
        
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <Button className="bg-purple-600 hover:bg-purple-700 text-white rounded-xl h-11 px-6 shadow-[0_0_20px_rgba(139,92,246,0.3)]">
              <Plus className="w-4 h-4 ml-2" />
              هدف جديد
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-[#0A0F2C] border-purple-500/20 text-white rounded-2xl max-w-md">
            <DialogHeader>
              <DialogTitle className="text-xl font-bold gradient-text">إنشاء هدف جديد</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreate} className="space-y-4 mt-4">
              <div className="space-y-2">
                <label className="text-sm text-white/70">عنوان الهدف</label>
                <Input name="title" required className="bg-white/5 border-white/10 text-white focus:border-purple-500/50" placeholder="مثال: شراء سيارة جديدة" />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-white/70">المبلغ المستهدف</label>
                <Input name="targetAmount" type="number" required min="100" className="bg-white/5 border-white/10 text-white font-data focus:border-purple-500/50" placeholder="0.00" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm text-white/70">الفئة</label>
                  <Select name="category" defaultValue="سيارة">
                    <SelectTrigger className="bg-white/5 border-white/10 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-[#0A0F2C] border-white/10 text-white">
                      <SelectItem value="سيارة">سيارة</SelectItem>
                      <SelectItem value="منزل">منزل</SelectItem>
                      <SelectItem value="سفر">سفر</SelectItem>
                      <SelectItem value="زواج">زواج</SelectItem>
                      <SelectItem value="طوارئ">طوارئ</SelectItem>
                      <SelectItem value="أخرى">أخرى</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-white/70">الموعد المستهدف</label>
                  <Input name="deadline" type="date" required className="bg-white/5 border-white/10 text-white focus:border-purple-500/50" />
                </div>
              </div>
              <Button type="submit" disabled={createGoal.isPending} className="w-full bg-purple-600 hover:bg-purple-700 text-white mt-6 h-11 rounded-xl">
                {createGoal.isPending ? 'جاري الإنشاء...' : 'حفظ الهدف'}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* SUMMARY */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-fade-up" style={{ animationDelay: '100ms' }}>
        <div className="glass-card p-4 flex items-center gap-4">
          <div className="bg-blue-500/10 p-3 rounded-full text-blue-400">
            <Target className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-white/40 uppercase tracking-widest mb-1">أهداف نشطة</p>
            <p className="text-2xl font-data font-bold text-white">{activeGoalsCount}</p>
          </div>
        </div>
        <div className="glass-card p-4 flex items-center gap-4">
          <div className="bg-emerald-500/10 p-3 rounded-full text-emerald-400">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-white/40 uppercase tracking-widest mb-1">إجمالي المدخرات</p>
            <p className="text-2xl font-data font-bold gradient-text-emerald">{totalSaved.toLocaleString('ar-SA')} ر.س</p>
          </div>
        </div>
        <div className="glass-card p-4 flex items-center gap-4 border-purple-500/20">
          <div className="bg-purple-500/10 p-3 rounded-full text-purple-400">
            <AlertCircle className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <div className="flex justify-between items-end mb-1">
              <p className="text-xs font-semibold text-white/40 uppercase tracking-widest">نسبة الإنجاز الكلية</p>
              <p className="text-lg font-data font-bold text-purple-400">{overallProgress}%</p>
            </div>
            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
              <div className="h-full bg-purple-500 rounded-full" style={{ width: `${overallProgress}%` }} />
            </div>
          </div>
        </div>
      </div>

      {/* GOALS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-up" style={{ animationDelay: '200ms' }}>
        {isLoading ? (
          Array(3).fill(0).map((_, i) => <Skeleton key={i} className="h-[280px] w-full bg-white/5 rounded-2xl" />)
        ) : goals?.length === 0 ? (
          <div className="col-span-full glass-card p-12 flex flex-col items-center justify-center text-center">
            <Target className="w-16 h-16 text-white/20 mb-4" />
            <h3 className="text-xl font-bold gradient-text mb-2">لا توجد أهداف حالياً</h3>
            <p className="text-white/50 mb-6">ابدأ بالتخطيط لمستقبلك وأضف هدفك المالي الأول.</p>
            <Button onClick={() => setIsAddOpen(true)} className="bg-purple-600/20 text-purple-300 hover:bg-purple-600/40 rounded-xl">
              إضافة هدف
            </Button>
          </div>
        ) : (
          goals?.map((goal) => {
            const theme = getCategoryTheme(goal.category);
            const percent = Math.min(100, Math.round((goal.currentAmount / goal.targetAmount) * 100));
            const daysLeft = goal.deadline ? Math.ceil((new Date(goal.deadline).getTime() - new Date().getTime()) / (1000 * 3600 * 24)) : null;
            
            return (
              <div key={goal.id} className={`glass-card relative overflow-hidden p-6 border-t-[6px] ${theme.border} group hover:-translate-y-1 transition-transform duration-300`}>
                <div className="flex justify-between items-start mb-6">
                  <div className={`p-3 rounded-2xl ${theme.bg}`}>
                    <Target className="w-6 h-6" />
                  </div>
                  <CircularProgress percent={percent} color={theme.color} />
                </div>
                
                <h3 className="text-lg font-bold text-white/90 mb-1">{goal.title}</h3>
                <p className="text-sm text-white/50 mb-6 line-clamp-1">{goal.description || `هدف لـ ${goal.category}`}</p>
                
                <div className="space-y-2 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-white/40">الرصيد الحالي</span>
                    <span className="font-data text-white">{goal.currentAmount.toLocaleString('ar-SA')}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-white/40">المستهدف</span>
                    <span className="font-data text-white">{goal.targetAmount.toLocaleString('ar-SA')}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
                  <div className="flex items-center gap-1.5 text-xs text-white/40">
                    <Calendar className="w-4 h-4" />
                    {daysLeft === null ? 'بلا موعد' : daysLeft > 0 ? `باقي ${daysLeft} يوم` : 'منتهي'}
                  </div>
                  
                  <Dialog open={contributeGoalId === goal.id} onOpenChange={(open) => !open && setContributeGoalId(null)}>
                    <DialogTrigger asChild>
                      <Button onClick={() => setContributeGoalId(Number(goal.id))} size="sm" className="bg-white/5 hover:bg-white/10 text-white rounded-lg h-8 px-4">
                        + مساهمة
                      </Button>
                    </DialogTrigger>
                    {contributeGoalId === goal.id && (
                      <DialogContent className="bg-[#0A0F2C] border-purple-500/20 text-white rounded-2xl max-w-sm">
                        <DialogHeader>
                          <DialogTitle className="text-lg font-bold gradient-text">إضافة مساهمة</DialogTitle>
                        </DialogHeader>
                        <form onSubmit={handleContribute} className="space-y-4 mt-2">
                          <p className="text-sm text-white/60 mb-4">أنت تساهم في هدف: <span className="text-white font-bold">{goal.title}</span></p>
                          <div className="space-y-2">
                            <label className="text-sm text-white/70">المبلغ (ر.س)</label>
                            <Input name="amount" type="number" required min="1" max={goal.targetAmount - goal.currentAmount} className="bg-white/5 border-white/10 text-white font-data focus:border-purple-500/50 text-xl text-center py-6" placeholder="0" />
                          </div>
                          <Button type="submit" disabled={contribute.isPending} className="w-full bg-purple-600 hover:bg-purple-700 text-white h-11 rounded-xl mt-2">
                            {contribute.isPending ? 'جاري الحفظ...' : 'تأكيد المساهمة'}
                          </Button>
                        </form>
                      </DialogContent>
                    )}
                  </Dialog>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
