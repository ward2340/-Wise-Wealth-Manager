import React, { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { 
  LayoutDashboard, Users, CreditCard, FileText, Settings, LogOut, Building2,
  CheckCircle2, Download, CreditCard as CreditCardIcon, ArrowUpRight, Zap
} from 'lucide-react';

export function InstitutionNav() {
  const [location] = useLocation();
  const navItems = [
    { name: "لوحة التحكم", path: "/institution-dashboard", icon: LayoutDashboard },
    { name: "إدارة المستخدمين", path: "/institution-users", icon: Users },
    { name: "الفوترة والفواتير", path: "/institution-billing", icon: CreditCard },
    { name: "التقارير", path: "/institution-reports", icon: FileText },
    { name: "الإعدادات", path: "/institution-settings", icon: Settings },
  ];

  return (
    <div className="flex flex-col h-full bg-white/5 border-l border-white/10 backdrop-blur-3xl p-6">
      <div className="flex items-center gap-3 mb-10">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-emerald-500 flex items-center justify-center shadow-lg">
          <Building2 className="w-5 h-5 text-white" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-white leading-tight">وعي للمؤسسات</h2>
          <p className="text-xs text-white/50">شركة الرياض للتقنية</p>
        </div>
      </div>

      <nav className="flex-1 space-y-2">
        {navItems.map((item) => {
          const active = location === item.path;
          return (
            <Link key={item.path} href={item.path} className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${active ? "bg-white/10 text-white shadow-sm border border-white/10" : "text-white/60 hover:bg-white/5 hover:text-white"}`}>
              <item.icon className={`w-5 h-5 ${active ? "text-purple-400" : ""}`} />
              <span className="font-medium">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="pt-6 border-t border-white/10 mt-auto">
        <div className="flex items-center gap-3 px-4 py-3">
          <div className="w-8 h-8 rounded-full bg-purple-500/20 border border-purple-500/30 flex items-center justify-center flex-shrink-0">
            <span className="text-sm font-bold text-purple-300">ف</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">فهد العتيبي</p>
            <p className="text-xs text-white/50 truncate">مدير النظام</p>
          </div>
          <Link href="/" className="flex-shrink-0">
             <LogOut className="w-4 h-4 text-white/40 hover:text-red-400 cursor-pointer transition-colors" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function InstitutionBilling() {
  const [toastMsg, setToastMsg] = useState("");
  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(""), 3000);
  };

  const invoices = [
    { id: '#INV-2026-07', period: 'يوليو 2026', amount: 799, status: 'مدفوع' },
    { id: '#INV-2026-06', period: 'يونيو 2026', amount: 799, status: 'مدفوع' },
    { id: '#INV-2026-05', period: 'مايو 2026', amount: 799, status: 'مدفوع' },
    { id: '#INV-2026-04', period: 'أبريل 2026', amount: 799, status: 'مدفوع' },
    { id: '#INV-2026-03', period: 'مارس 2026', amount: 799, status: 'مدفوع' },
    { id: '#INV-2026-02', period: 'فبراير 2026', amount: 799, status: 'مدفوع' },
  ];

  return (
    <div className="flex min-h-screen text-white" dir="rtl">
      <aside className="hidden md:block w-64 flex-shrink-0 z-20">
        <div className="fixed top-0 right-0 w-64 h-full">
          <InstitutionNav />
        </div>
      </aside>
      
      <main className="flex-1 mr-0 md:mr-64 p-6 lg:p-10 z-10 space-y-8 animate-fade-up">
        {/* Header */}
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white mb-1">الفوترة والفواتير</h1>
            <p className="text-white/50 text-sm">إدارة اشتراك المؤسسة وطرق الدفع والفواتير السابقة.</p>
          </div>
        </header>

        {/* CURRENT PLAN CARD */}
        <div className="glass-strong relative overflow-hidden rounded-2xl border border-purple-500/30 p-8 shadow-[0_0_40px_rgba(139,92,246,0.1)]">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-emerald-500"></div>
          <div className="flex flex-col md:flex-row justify-between gap-8">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-2xl font-bold text-white">باقة النمو <span className="text-purple-400">Growth</span></h2>
                <span className="px-3 py-1 text-xs font-semibold rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> نشط
                </span>
              </div>
              <p className="text-white/60 text-sm max-w-md mb-6">
                الباقة المثالية للشركات المتوسطة التي تبحث عن تحليلات أعمق وميزات إدارة متقدمة لفريق العمل.
              </p>
              <div className="flex flex-wrap gap-y-2 gap-x-6">
                <div className="flex items-center gap-2 text-sm text-white/80">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> حتى 200 موظف
                </div>
                <div className="flex items-center gap-2 text-sm text-white/80">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> تحليلات متقدمة
                </div>
                <div className="flex items-center gap-2 text-sm text-white/80">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> تقارير مدعومة بالذكاء الاصطناعي
                </div>
                <div className="flex items-center gap-2 text-sm text-white/80">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> تصدير PDF/Excel
                </div>
              </div>
            </div>
            
            <div className="flex flex-col justify-between items-start md:items-end min-w-[200px]">
              <div className="text-right w-full md:w-auto">
                <p className="text-sm text-white/50 mb-1">تكلفة الاشتراك</p>
                <div className="flex items-baseline gap-1 justify-start md:justify-end">
                  <span className="text-4xl font-data font-bold text-white">799</span>
                  <span className="text-white/40">ر.س / شهر</span>
                </div>
                <p className="text-xs text-white/40 mt-2">التجديد القادم: 15 أغسطس 2026</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 mt-6 w-full md:w-auto">
                <button onClick={() => showToast("فتح نافذة طرق الدفع")} className="px-6 py-2.5 rounded-xl border border-white/20 hover:bg-white/5 transition-all text-sm font-medium w-full sm:w-auto text-center">
                  إدارة طريقة الدفع
                </button>
                <button onClick={() => showToast("التواصل مع المبيعات للترقية")} className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-emerald-600 hover:opacity-90 transition-all text-sm font-medium shadow-lg shadow-purple-500/20 w-full sm:w-auto text-center">
                  ترقية إلى Enterprise
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* SUBSCRIPTION PLANS */}
        <div>
          <h3 className="text-lg font-bold text-white mb-4">باقات الاشتراك</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Starter */}
            <div className="glass-card p-6 flex flex-col hover:border-white/20 transition-all">
              <h4 className="text-xl font-bold text-white mb-2">الأساسية <span className="text-white/50 font-normal">Starter</span></h4>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-3xl font-data font-bold text-white">299</span>
                <span className="text-white/40 text-sm">ر.س / شهر</span>
              </div>
              <div className="space-y-3 mb-8 flex-1">
                <div className="flex items-center gap-3 text-sm text-white/70">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" /> حتى 50 موظف
                </div>
                <div className="flex items-center gap-3 text-sm text-white/70">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" /> لوحة تحكم أساسية
                </div>
                <div className="flex items-center gap-3 text-sm text-white/70">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" /> تقارير شهرية بسيطة
                </div>
                <div className="flex items-center gap-3 text-sm text-white/70">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" /> دعم عبر البريد الإلكتروني
                </div>
              </div>
              <button disabled className="w-full py-2.5 rounded-xl border border-white/5 bg-white/5 text-white/40 cursor-not-allowed font-medium text-sm">
                ترقية للأساسية
              </button>
            </div>

            {/* Growth (Current) */}
            <div className="glass-card p-6 flex flex-col border-purple-500/30 relative shadow-[0_0_30px_rgba(139,92,246,0.05)]">
              <div className="absolute top-0 right-6 -translate-y-1/2 px-3 py-1 bg-purple-500 text-white text-xs font-bold rounded-full shadow-lg">
                الخطة الحالية
              </div>
              <h4 className="text-xl font-bold text-purple-400 mb-2">النمو <span className="text-white/50 font-normal">Growth</span></h4>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-3xl font-data font-bold text-white">799</span>
                <span className="text-white/40 text-sm">ر.س / شهر</span>
              </div>
              <div className="space-y-3 mb-8 flex-1">
                <div className="flex items-center gap-3 text-sm text-white/90">
                  <CheckCircle2 className="w-4 h-4 text-purple-400 flex-shrink-0" /> حتى 200 موظف
                </div>
                <div className="flex items-center gap-3 text-sm text-white/90">
                  <CheckCircle2 className="w-4 h-4 text-purple-400 flex-shrink-0" /> تحليلات متقدمة للأقسام
                </div>
                <div className="flex items-center gap-3 text-sm text-white/90">
                  <CheckCircle2 className="w-4 h-4 text-purple-400 flex-shrink-0" /> تقارير AI مفصلة
                </div>
                <div className="flex items-center gap-3 text-sm text-white/90">
                  <CheckCircle2 className="w-4 h-4 text-purple-400 flex-shrink-0" /> دعم فني ذو أولوية
                </div>
              </div>
              <button disabled className="w-full py-2.5 rounded-xl border border-purple-500/20 bg-purple-500/10 text-purple-300 font-medium text-sm cursor-default">
                باقتك الحالية
              </button>
            </div>

            {/* Enterprise */}
            <div className="glass-card p-6 flex flex-col border-amber-500/20 hover:border-amber-500/40 transition-all relative">
              <div className="absolute top-0 right-6 -translate-y-1/2 px-3 py-1 bg-gradient-to-r from-amber-500 to-amber-600 text-white text-xs font-bold rounded-full shadow-lg">
                الأكثر شمولاً
              </div>
              <h4 className="text-xl font-bold text-amber-400 mb-2">الشركات <span className="text-white/50 font-normal">Enterprise</span></h4>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-3xl font-data font-bold text-white text-xl">تواصل معنا</span>
              </div>
              <div className="space-y-3 mb-8 flex-1">
                <div className="flex items-center gap-3 text-sm text-white/90">
                  <Zap className="w-4 h-4 text-amber-400 flex-shrink-0" /> عدد غير محدود للموظفين
                </div>
                <div className="flex items-center gap-3 text-sm text-white/90">
                  <Zap className="w-4 h-4 text-amber-400 flex-shrink-0" /> تخصيص العلامة التجارية (White Label)
                </div>
                <div className="flex items-center gap-3 text-sm text-white/90">
                  <Zap className="w-4 h-4 text-amber-400 flex-shrink-0" /> الربط مع أنظمة HR الداخلية
                </div>
                <div className="flex items-center gap-3 text-sm text-white/90">
                  <Zap className="w-4 h-4 text-amber-400 flex-shrink-0" /> مدير حساب مخصص 24/7
                </div>
              </div>
              <button onClick={() => showToast("تم توجيهك لفريق المبيعات")} className="w-full py-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 transition-colors font-medium text-sm flex items-center justify-center gap-2">
                تواصل مع المبيعات <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* INVOICES TABLE */}
          <div className="lg:col-span-2 glass-card overflow-hidden">
            <div className="p-6 border-b border-white/10 flex items-center justify-between">
              <h3 className="text-base font-bold text-white/90">الفواتير السابقة</h3>
              <button onClick={() => showToast("تصدير جميع الفواتير...")} className="flex items-center gap-2 text-sm text-purple-400 hover:text-purple-300 transition-colors">
                <Download className="w-4 h-4" /> تصدير الكل
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse" dir="rtl">
                <thead>
                  <tr className="bg-white/5 border-b border-white/10">
                    <th className="p-4 text-xs font-semibold text-white/50">رقم الفاتورة</th>
                    <th className="p-4 text-xs font-semibold text-white/50">الفترة</th>
                    <th className="p-4 text-xs font-semibold text-white/50">المبلغ</th>
                    <th className="p-4 text-xs font-semibold text-white/50">الحالة</th>
                    <th className="p-4 text-xs font-semibold text-white/50 text-center">إجراءات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {invoices.map((inv, i) => (
                    <tr key={i} className="hover:bg-white/5 transition-colors">
                      <td className="p-4 text-sm font-data text-white/70">{inv.id}</td>
                      <td className="p-4 text-sm font-medium text-white/90">{inv.period}</td>
                      <td className="p-4 text-sm font-data text-white">{inv.amount} <span className="text-xs text-white/40 font-sans">ر.س</span></td>
                      <td className="p-4">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400"></div>
                          {inv.status}
                        </span>
                      </td>
                      <td className="p-4 text-center">
                        <button onClick={() => showToast(`جارٍ تحميل الفاتورة ${inv.id}...`)} className="text-xs text-white/50 hover:text-white transition-colors underline decoration-white/20 underline-offset-4">
                          تحميل PDF
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* PAYMENT METHOD */}
          <div className="glass-card p-6 h-fit">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-base font-bold text-white/90">طريقة الدفع</h3>
              <button onClick={() => showToast("تعديل طريقة الدفع")} className="text-sm text-purple-400 hover:text-purple-300 transition-colors">تغيير</button>
            </div>
            
            <div className="p-4 rounded-xl border border-white/10 bg-white/5 flex items-center gap-4 relative overflow-hidden">
              <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/5 rounded-full blur-xl"></div>
              <div className="w-12 h-8 rounded bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-md z-10">
                <span className="text-white font-bold text-xs italic tracking-wider">VISA</span>
              </div>
              <div className="z-10">
                <p className="text-sm font-medium text-white flex items-center gap-2">
                  <span className="font-data tracking-widest text-white/40">•••• •••• ••••</span> 
                  <span className="font-data">4242</span>
                </p>
                <p className="text-xs text-white/50 mt-1">تاريخ الانتهاء: 12/27</p>
              </div>
            </div>

            <div className="mt-6 p-4 rounded-xl border border-amber-500/20 bg-amber-500/5 flex items-start gap-3">
              <CreditCardIcon className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
              <p className="text-xs text-amber-200/80 leading-relaxed">
                سيتم خصم مبلغ 799 ر.س تلقائياً في 15 أغسطس 2026. يمكنك إلغاء الاشتراك في أي وقت قبل هذا التاريخ.
              </p>
            </div>
          </div>
        </div>

      </main>

      {toastMsg && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 glass-strong px-6 py-3 rounded-full animate-fade-up border border-purple-500/30 text-white shadow-2xl">
          {toastMsg}
        </div>
      )}
    </div>
  );
}
