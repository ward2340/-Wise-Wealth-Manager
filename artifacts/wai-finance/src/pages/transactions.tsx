import React, { useState } from 'react';
import { 
  useListTransactions, 
  useCreateTransaction, 
  useDeleteTransaction 
} from '@workspace/api-client-react';
import { 
  Search, Plus, Trash2, ArrowUpRight, ArrowDownRight, 
  Filter, ChevronRight, ChevronLeft, CreditCard
} from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { Skeleton } from '@/components/ui/skeleton';

export default function Transactions() {
  const [page, setPage] = useState(1);
  const [type, setType] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const limit = 10;

  const { data, isLoading } = useListTransactions({
    params: {
      limit,
      offset: (page - 1) * limit,
      type: type !== 'all' ? (type as any) : undefined,
      search: search || undefined
    }
  });

  const createTx = useCreateTransaction();
  const deleteTx = useDeleteTransaction();

  const handleCreate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const amount = Number(formData.get('amount'));
    
    createTx.mutate({
      description: formData.get('description') as string,
      amount,
      type: formData.get('type') as 'income' | 'expense',
      category: formData.get('category') as string,
      date: formData.get('date') as string,
    }, {
      onSuccess: () => {
        toast.success('تمت إضافة المعاملة بنجاح');
        setIsDialogOpen(false);
      },
      onError: () => {
        toast.error('حدث خطأ أثناء الإضافة');
      }
    });
  };

  const handleDelete = (id: string) => {
    if (window.confirm('هل أنت متأكد من حذف هذه المعاملة؟')) {
      deleteTx.mutate({ id }, {
        onSuccess: () => toast.success('تم الحذف بنجاح')
      });
    }
  };

  const transactions = data?.transactions || [];
  const total = data?.total || 0;
  const totalPages = Math.ceil(total / limit);

  // Mock stats since there's no endpoint for just stats
  const totalIncome = transactions.filter(t => t.type === 'income').reduce((acc, t) => acc + t.amount, 0);
  const totalExpense = transactions.filter(t => t.type === 'expense').reduce((acc, t) => acc + t.amount, 0);
  const net = totalIncome - totalExpense;

  const getCategoryColor = (cat: string) => {
    const colors: Record<string, string> = {
      'طعام': 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
      'مواصلات': 'bg-blue-500/10 text-blue-400 border-blue-500/20',
      'تسوق': 'bg-purple-500/10 text-purple-400 border-purple-500/20',
      'فواتير': 'bg-amber-500/10 text-amber-400 border-amber-500/20',
      'راتب': 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    };
    return colors[cat] || 'bg-white/5 text-white/70 border-white/10';
  };

  return (
    <div className="space-y-6 pb-20 md:pb-8 min-h-[100dvh] pt-4 px-4 md:px-8 max-w-7xl mx-auto">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 animate-fade-up">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">المعاملات المالية</h1>
          <p className="text-white/50">سجل كامل لعملياتك المالية</p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-purple-500/20 text-purple-300 border border-purple-500/30 hover:bg-purple-500/30 hover:text-white transition-all rounded-xl h-11 px-6">
              <Plus className="w-4 h-4 ml-2" />
              إضافة معاملة
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-[#0A0F2C] border-purple-500/20 text-white rounded-2xl max-w-md">
            <DialogHeader>
              <DialogTitle className="text-xl font-bold gradient-text">إضافة معاملة جديدة</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreate} className="space-y-4 mt-4">
              <div className="space-y-2">
                <label className="text-sm text-white/70">الوصف</label>
                <Input name="description" required className="bg-white/5 border-white/10 text-white focus:border-purple-500/50" placeholder="مثال: راتب، بقالة..." />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm text-white/70">المبلغ</label>
                  <Input name="amount" type="number" required min="1" className="bg-white/5 border-white/10 text-white font-data focus:border-purple-500/50" placeholder="0.00" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-white/70">النوع</label>
                  <Select name="type" defaultValue="expense">
                    <SelectTrigger className="bg-white/5 border-white/10 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-[#0A0F2C] border-white/10 text-white">
                      <SelectItem value="expense">صادر (مصروف)</SelectItem>
                      <SelectItem value="income">وارد (دخل)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm text-white/70">الفئة</label>
                  <Select name="category" defaultValue="طعام">
                    <SelectTrigger className="bg-white/5 border-white/10 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-[#0A0F2C] border-white/10 text-white">
                      <SelectItem value="راتب">راتب</SelectItem>
                      <SelectItem value="طعام">طعام</SelectItem>
                      <SelectItem value="مواصلات">مواصلات</SelectItem>
                      <SelectItem value="تسوق">تسوق</SelectItem>
                      <SelectItem value="فواتير">فواتير</SelectItem>
                      <SelectItem value="أخرى">أخرى</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-white/70">التاريخ</label>
                  <Input name="date" type="date" required defaultValue={new Date().toISOString().split('T')[0]} className="bg-white/5 border-white/10 text-white focus:border-purple-500/50" />
                </div>
              </div>
              <Button type="submit" disabled={createTx.isPending} className="w-full bg-purple-600 hover:bg-purple-700 text-white mt-6 h-11 rounded-xl">
                {createTx.isPending ? 'جاري الإضافة...' : 'حفظ المعاملة'}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* STATS BAR */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-fade-up" style={{ animationDelay: '100ms' }}>
        <div className="glass-card p-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-white/40 uppercase tracking-widest mb-1">الإجمالي الوارد</p>
            <p className="text-2xl font-data font-bold text-emerald-400">{totalIncome.toLocaleString('ar-SA')} ر.س</p>
          </div>
          <div className="bg-emerald-500/10 p-3 rounded-full text-emerald-400">
            <ArrowUpRight className="w-5 h-5" />
          </div>
        </div>
        <div className="glass-card p-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-white/40 uppercase tracking-widest mb-1">الإجمالي الصادر</p>
            <p className="text-2xl font-data font-bold text-red-400">{totalExpense.toLocaleString('ar-SA')} ر.س</p>
          </div>
          <div className="bg-red-500/10 p-3 rounded-full text-red-400">
            <ArrowDownRight className="w-5 h-5" />
          </div>
        </div>
        <div className="glass-card p-4 flex items-center justify-between border-purple-500/20">
          <div>
            <p className="text-xs font-semibold text-white/40 uppercase tracking-widest mb-1">صافي الفترة</p>
            <p className="text-2xl font-data font-bold gradient-text">{net.toLocaleString('ar-SA')} ر.س</p>
          </div>
          <div className="bg-purple-500/10 p-3 rounded-full text-purple-400">
            <CreditCard className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* FILTERS */}
      <div className="glass-card p-4 flex flex-col md:flex-row gap-4 animate-fade-up" style={{ animationDelay: '200ms' }}>
        <div className="relative flex-1">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
          <Input 
            placeholder="ابحث في المعاملات..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-4 pr-10 bg-white/5 border-white/10 text-white h-10 w-full"
          />
        </div>
        <Select value={type} onValueChange={setType}>
          <SelectTrigger className="w-full md:w-[180px] bg-white/5 border-white/10 text-white">
            <Filter className="w-4 h-4 ml-2 opacity-50" />
            <SelectValue placeholder="النوع" />
          </SelectTrigger>
          <SelectContent className="bg-[#0A0F2C] border-white/10 text-white">
            <SelectItem value="all">الكل</SelectItem>
            <SelectItem value="income">وارد فقط</SelectItem>
            <SelectItem value="expense">صادر فقط</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* TABLE */}
      <div className="glass-card rounded-2xl overflow-hidden animate-fade-up" style={{ animationDelay: '300ms' }}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-right">
            <thead className="bg-white/5 text-white/60 text-xs uppercase tracking-widest">
              <tr>
                <th className="px-6 py-4 font-semibold">التاريخ</th>
                <th className="px-6 py-4 font-semibold">الوصف</th>
                <th className="px-6 py-4 font-semibold">الفئة</th>
                <th className="px-6 py-4 font-semibold">النوع</th>
                <th className="px-6 py-4 font-semibold">المبلغ</th>
                <th className="px-6 py-4 font-semibold">إجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {isLoading ? (
                Array(5).fill(0).map((_, i) => (
                  <tr key={i}>
                    <td colSpan={6} className="px-6 py-4">
                      <Skeleton className="h-6 w-full bg-white/5 rounded" />
                    </td>
                  </tr>
                ))
              ) : transactions.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-white/40">
                    لا توجد معاملات تطابق بحثك.
                  </td>
                </tr>
              ) : (
                transactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-white/70">
                      {new Date(tx.date).toLocaleDateString('ar-SA')}
                    </td>
                    <td className="px-6 py-4 text-white/90 font-medium">
                      {tx.description}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs border ${getCategoryColor(tx.category)}`}>
                        {tx.category}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {tx.type === 'income' ? (
                        <span className="badge-income px-2.5 py-1 rounded-full text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center w-fit gap-1">
                          <ArrowUpRight className="w-3 h-3" /> وارد
                        </span>
                      ) : (
                        <span className="badge-expense px-2.5 py-1 rounded-full text-xs bg-red-500/10 text-red-400 border border-red-500/20 flex items-center w-fit gap-1">
                          <ArrowDownRight className="w-3 h-3" /> صادر
                        </span>
                      )}
                    </td>
                    <td className={`px-6 py-4 whitespace-nowrap font-data font-bold ${tx.type === 'income' ? 'text-emerald-400' : 'text-white'}`}>
                      {tx.type === 'income' ? '+' : '-'}{tx.amount.toLocaleString('ar-SA')}
                    </td>
                    <td className="px-6 py-4">
                      <button 
                        onClick={() => handleDelete(tx.id)}
                        className="text-white/40 hover:text-red-400 transition-colors p-2 hover:bg-red-500/10 rounded-lg"
                        title="حذف"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        
        {/* Pagination */}
        {totalPages > 1 && (
          <div className="p-4 border-t border-white/5 flex items-center justify-between">
            <span className="text-sm text-white/50">
              صفحة {page} من {totalPages}
            </span>
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
                className="bg-transparent border-white/10 text-white hover:bg-white/5"
              >
                <ChevronRight className="w-4 h-4 ml-1" /> السابق
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="bg-transparent border-white/10 text-white hover:bg-white/5"
              >
                التالي <ChevronLeft className="w-4 h-4 mr-1" />
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
