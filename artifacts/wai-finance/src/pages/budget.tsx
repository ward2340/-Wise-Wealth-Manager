import React, { useState } from 'react';
import { useListBudgets, useCreateBudget } from '@workspace/api-client-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Wallet, Plus, AlertCircle, CheckCircle2, MoreHorizontal, Settings2 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { Skeleton } from '@/components/ui/skeleton';

export default function Budget() {
  const { data: budgets, isLoading } = useListBudgets();
  const createBudget = useCreateBudget();
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [period, setPeriod] = useState('monthly');

  const handleCreate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    createBudget.mutate({
      data: {
        category: formData.get('category') as string,
        limit: Number(formData.get('limit')),
        color: formData.get('color') as string,
        period: 'monthly',
      }
    }, {
      onSuccess: () => {
        toast.success('تم إنشاء الميزانية بنجاح');
        setIsAddOpen(false);
      },
      onError: () => toast.error('حدث خطأ أثناء الإنشاء')
    });
  };

  const totalLimit = budgets?.reduce((acc, b) => acc + b.limit, 0) || 0;
  const totalSpent = budgets?.reduce((acc, b) => acc + b.spent, 0) || 0;
  const remaining = totalLimit - totalSpent;
  const overallPercent = totalLimit > 0 ? (totalSpent / totalLimit) * 100 : 0;
  
  const isDanger = overallPercent > 85;

  return (
    <div className="space-y-6 pb-20 md:pb-8 min-h-[100dvh] pt-4 px-4 md:px-8 max-w-7xl mx-auto">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 animate-fade-up">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">الميزانية الشخصية</h1>
          <p className="text-white/50">تحكم بمصروفاتك وراقب ميزانيتك بذكاء</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="glass-card p-1 flex rounded-xl border-white/5">
            {['شهري', 'ربعي', 'سنوي'].map((p, i) => (
              <button 
                key={i} 
                onClick={() => setPeriod(['monthly','quarterly','yearly'][i])}
                className={`px-4 py-1.5 text-sm rounded-lg transition-colors ${period === ['monthly','quarterly','yearly'][i] ? 'bg-white/10 text-white font-bold' : 'text-white/40 hover:text-white/70'}`}
              >
                {p}
              </button>
            ))}
          </div>
          <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
            <DialogTrigger asChild>
              <Button className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/30 rounded-xl h-10 px-4">
                <Plus className="w-4 h-4 ml-1" /> فئة جديدة
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-[#0A0F2C] border-emerald-500/20 text-white rounded-2xl max-w-md">
              <DialogHeader>
                <DialogTitle className="text-xl font-bold text-emerald-400">إضافة ميزانية فئة</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleCreate} className="space-y-4 mt-4">
                <div className="space-y-2">
                  <label className="text-sm text-white/70">الفئة</label>
                  <Input name="category" required className="bg-white/5 border-white/10 text-white focus:border-emerald-500/50" placeholder="مثال: مطاعم، تسوق..." />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-white/70">الحد الأقصى (ر.س)</label>
                  <Input name="limit" type="number" required min="1" className="bg-white/5 border-white/10 text-white font-data focus:border-emerald-500/50" placeholder="0" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-white/70">اللون المميز</label>
                  <Select name="color" defaultValue="#10B981">
                    <SelectTrigger className="bg-white/5 border-white/10 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-[#0A0F2C] border-white/10 text-white">
                      <SelectItem value="#10B981"><div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-emerald-500" /> أخضر زمردي</div></SelectItem>
                      <SelectItem value="#8B5CF6"><div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-purple-500" /> بنفسجي</div></SelectItem>
                      <SelectItem value="#F59E0B"><div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-amber-500" /> ذهبي</div></SelectItem>
                      <SelectItem value="#3B82F6"><div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-blue-500" /> أزرق</div></SelectItem>
                      <SelectItem value="#EF4444"><div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-red-500" /> أحمر</div></SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button type="submit" disabled={createBudget.isPending} className="w-full bg-emerald-600 hover:bg-emerald-700 text-white mt-6 h-11 rounded-xl">
                  {createBudget.isPending ? 'جاري الإنشاء...' : 'حفظ الفئة'}
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* OVERVIEW */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-fade-up" style={{ animationDelay: '100ms' }}>
        <div className="glass-card p-5">
          <p className="text-xs font-semibold text-white/40 uppercase tracking-widest mb-2">إجمالي الميزانية المحددة</p>
          <p className="text-3xl font-data font-bold text-white">{totalLimit.toLocaleString('ar-SA')} <span className="text-lg text-white/40">ر.س</span></p>
        </div>
        <div className={`glass-card p-5 border-l-4 ${isDanger ? 'border-red-500 bg-red-500/5' : 'border-transparent'}`}>
          <p className="text-xs font-semibold text-white/40 uppercase tracking-widest mb-2">إجمالي المنصرف</p>
          <p className={`text-3xl font-data font-bold ${isDanger ? 'text-red-400' : 'text-white'}`}>{totalSpent.toLocaleString('ar-SA')} <span className="text-lg text-white/40">ر.س</span></p>
          {isDanger && <p className="text-xs text-red-400 mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3"/> اقتربت من تخطي الميزانية</p>}
        </div>
        <div className="glass-card p-5 border-emerald-500/20">
          <p className="text-xs font-semibold text-white/40 uppercase tracking-widest mb-2">المتبقي للصرف</p>
          <p className="text-3xl font-data font-bold text-emerald-400">{remaining.toLocaleString('ar-SA')} <span className="text-lg text-emerald-400/50">ر.س</span></p>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-up" style={{ animationDelay: '200ms' }}>
        
        {/* Left: Categories List */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-lg font-bold text-white/90 mb-2">فئات الميزانية</h2>
          {isLoading ? (
            Array(4).fill(0).map((_, i) => <Skeleton key={i} className="h-32 w-full bg-white/5 rounded-2xl" />)
          ) : budgets?.length === 0 ? (
            <div className="glass-card p-12 text-center text-white/40">
              <Settings2 className="w-12 h-12 mx-auto mb-3 opacity-20" />
              <p>لم تقم بإعداد أي فئات للميزانية بعد.</p>
            </div>
          ) : (
            budgets?.map((budget) => {
              const percent = (budget.spent / budget.limit) * 100;
              const isOver = percent >= 100;
              const isWarning = percent >= 80 && !isOver;
              const statusColor = isOver ? 'text-red-400' : isWarning ? 'text-amber-400' : 'text-emerald-400';
              const statusText = isOver ? 'تجاوزت الحد' : isWarning ? 'تحذير' : 'ممتاز';
              const Icon = isOver ? AlertCircle : CheckCircle2;

              return (
                <div key={budget.id} className="glass-card p-5 group hover:border-white/10 transition-colors">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-white/5" style={{ color: budget.color }}>
                        <Wallet className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-bold text-white/90">{budget.category}</h3>
                        <p className="text-xs text-white/40 mt-0.5">ميزانية شهرية</p>
                      </div>
                    </div>
                    <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-white/5 ${statusColor}`}>
                      <Icon className="w-3.5 h-3.5" />
                      {statusText}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-white/60">
                        المنصرف: <span className="font-data font-bold text-white">{budget.spent.toLocaleString('ar-SA')}</span> من <span className="font-data">{budget.limit.toLocaleString('ar-SA')}</span> ر.س
                      </span>
                      <span className="font-data font-bold" style={{ color: budget.color }}>{percent.toFixed(0)}%</span>
                    </div>
                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                      <div 
                        className="h-full rounded-full transition-all duration-1000" 
                        style={{ 
                          width: `${Math.min(percent, 100)}%`, 
                          backgroundColor: isOver ? '#EF4444' : budget.color 
                        }} 
                      />
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Right: Breakdown Chart */}
        <div className="glass-card p-6 flex flex-col">
          <h2 className="text-lg font-bold text-white/90 mb-6">توزيع الميزانية</h2>
          <div className="flex-1 flex flex-col items-center justify-center min-h-[300px]">
            {isLoading ? (
              <Skeleton className="h-48 w-48 rounded-full bg-white/5" />
            ) : budgets?.length === 0 ? (
              <p className="text-white/30 text-sm">لا توجد بيانات</p>
            ) : (
              <>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Tooltip 
                      contentStyle={{ background: 'rgba(5,9,31,0.9)', border: '1px solid rgba(139,92,246,0.3)', borderRadius: '12px', color: 'white' }}
                      itemStyle={{ fontFamily: 'Space Grotesk' }}
                      formatter={(value: number) => [`${value.toLocaleString('ar-SA')} ر.س`, 'الحد الأقصى']}
                    />
                    <Pie
                      data={budgets}
                      cx="50%"
                      cy="50%"
                      innerRadius={70}
                      outerRadius={100}
                      paddingAngle={4}
                      dataKey="limit"
                      nameKey="category"
                      stroke="none"
                    >
                      {budgets?.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="w-full mt-6 space-y-3">
                  {budgets?.map((entry) => (
                    <div key={entry.id} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.color }} />
                        <span className="text-white/70">{entry.category}</span>
                      </div>
                      <span className="font-data text-white/50">{((entry.limit / totalLimit) * 100).toFixed(0)}%</span>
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
