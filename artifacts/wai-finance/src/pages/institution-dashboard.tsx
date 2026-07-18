import React, { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { 
  LayoutDashboard, Users, CreditCard, FileText, Settings, LogOut, Building2,
  TrendingUp, Activity, UserPlus, Bell, Download
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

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

export default function InstitutionDashboard() {
  const [toastMsg, setToastMsg] = useState("");
  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(""), 3000);
  };

  const awarenessData = [
    { name: 'يناير', value: 58 },
    { name: 'فبراير', value: 62 },
    { name: 'مارس', value: 67 },
    { name: 'أبريل', value: 70 },
    { name: 'مايو', value: 72 },
    { name: 'يونيو', value: 74 },
  ];

  const behaviorData = [
    { name: 'مدخر', value: 42, color: '#10B981' },
    { name: 'متوازن', value: 35, color: '#8B5CF6' },
    { name: 'مُنفق', value: 23, color: '#F59E0B' },
  ];

  const departmentsData = [
    { name: 'المالية', users: 15, score: 91, progress: 91, status: 'ممتاز', color: 'text-amber-500', barColor: 'bg-amber-500' },
    { name: 'تقنية المعلومات', users: 22, score: 85, progress: 85, status: 'جيد جداً', color: 'text-emerald-500', barColor: 'bg-emerald-500' },
    { name: 'الموارد البشرية', users: 18, score: 78, progress: 78, status: 'جيد', color: 'text-blue-500', barColor: 'bg-blue-500' },
    { name: 'التسويق', users: 14, score: 74, progress: 74, status: 'متوسط', color: 'text-yellow-500', barColor: 'bg-yellow-500' },
    { name: 'المبيعات', users: 12, score: 62, progress: 62, status: 'يحتاج تحسين', color: 'text-orange-500', barColor: 'bg-orange-500' },
    { name: 'العمليات', users: 6, score: 55, progress: 55, status: 'ضعيف', color: 'text-red-500', barColor: 'bg-red-500' },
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
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white mb-1">لوحة تحكم المؤسسة</h1>
            <p className="text-white/50 text-sm">مرحباً فهد، إليك نظرة عامة على الأداء المالي للموظفين.</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 text-xs font-semibold rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">خطة Growth</span>
          </div>
        </header>

        {/* TOP KPI ROW */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="glass-card p-6 group cursor-pointer hover:border-purple-500/30 transition-colors">
            <div className="flex items-start justify-between mb-2">
              <p className="text-sm font-semibold text-white/40 uppercase tracking-widest">إجمالي الموظفين</p>
              <div className="p-2 rounded-lg bg-white/5 group-hover:bg-white/10 transition-colors"><Users className="w-4 h-4 text-white/70" /></div>
            </div>
            <p className="text-4xl font-data font-bold gradient-text">87</p>
            <p className="text-xs text-emerald-400 mt-2 flex items-center gap-1"><TrendingUp className="w-3 h-3" /> +12 هذا الربع</p>
          </div>
          
          <div className="glass-card p-6 group cursor-pointer hover:border-emerald-500/30 transition-colors">
            <div className="flex items-start justify-between mb-2">
              <p className="text-sm font-semibold text-white/40 uppercase tracking-widest">متوسط الوعي</p>
              <div className="p-2 rounded-lg bg-emerald-500/10 group-hover:bg-emerald-500/20 transition-colors"><TrendingUp className="w-4 h-4 text-emerald-400" /></div>
            </div>
            <p className="text-4xl font-data font-bold gradient-text-emerald">74<span className="text-lg text-white/30 font-sans">/100</span></p>
            <p className="text-xs text-emerald-400 mt-2">+8 نقاط هذا الشهر</p>
          </div>
          
          <div className="glass-card p-6 group cursor-pointer hover:border-purple-500/30 transition-colors">
            <div className="flex items-start justify-between mb-2">
              <p className="text-sm font-semibold text-white/40 uppercase tracking-widest">الموظفون النشطون</p>
              <div className="p-2 rounded-lg bg-purple-500/10 group-hover:bg-purple-500/20 transition-colors"><Activity className="w-4 h-4 text-purple-400" /></div>
            </div>
            <p className="text-4xl font-data font-bold gradient-text-purple">71</p>
            <p className="text-xs text-white/40 mt-2">81.6% من إجمالي الموظفين</p>
          </div>
          
          <div className="glass-card p-6 group cursor-pointer hover:border-amber-500/30 transition-colors">
            <div className="flex items-start justify-between mb-2">
              <p className="text-sm font-semibold text-white/40 uppercase tracking-widest">تقارير هذا الشهر</p>
              <div className="p-2 rounded-lg bg-amber-500/10 group-hover:bg-amber-500/20 transition-colors"><FileText className="w-4 h-4 text-amber-400" /></div>
            </div>
            <p className="text-4xl font-data font-bold gradient-text-gold">24</p>
            <p className="text-xs text-amber-400 mt-2">تقرير جاهز للعرض</p>
          </div>
        </div>

        {/* MAIN CHARTS ROW */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 glass-card p-6">
            <h3 className="text-base font-bold text-white/90 mb-6">مؤشر الوعي الجماعي</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={awarenessData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="inst-awareness-grad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                  <XAxis dataKey="name" stroke="rgba(255,255,255,0.4)" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis stroke="rgba(255,255,255,0.4)" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{background:'rgba(5,9,31,0.9)',border:'1px solid rgba(139,92,246,0.3)',borderRadius:'12px',color:'white'}} itemStyle={{color:'white'}} />
                  <Area type="monotone" dataKey="value" stroke="#8B5CF6" strokeWidth={3} fillOpacity={1} fill="url(#inst-awareness-grad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
          
          <div className="glass-card p-6 flex flex-col">
            <h3 className="text-base font-bold text-white/90 mb-6">توزيع السلوك المالي</h3>
            <div className="h-48 relative flex-1">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <defs>
                    <linearGradient id="inst-behavior-grad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0.8}/>
                    </linearGradient>
                  </defs>
                  <Pie data={behaviorData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value" stroke="none">
                    {behaviorData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{background:'rgba(5,9,31,0.9)',border:'1px solid rgba(139,92,246,0.3)',borderRadius:'12px',color:'white'}} itemStyle={{color:'white'}} />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <span className="text-2xl font-data font-bold text-white">100%</span>
              </div>
            </div>
            <div className="mt-4 space-y-2">
              {behaviorData.map(item => (
                <div key={item.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                    <span className="text-white/70">{item.name}</span>
                  </div>
                  <span className="font-data font-bold">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* QUICK ACTIONS BAR */}
        <div className="glass-card p-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button onClick={() => showToast("جاري فتح نافذة الدعوة...")} className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-purple-500/30 transition-all text-sm font-medium">
              <UserPlus className="w-4 h-4 text-purple-400" />
              دعوة موظف
            </button>
            <button onClick={() => showToast("جاري إنشاء التقرير...")} className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-emerald-500/30 transition-all text-sm font-medium">
              <FileText className="w-4 h-4 text-emerald-400" />
              إنشاء تقرير
            </button>
            <button onClick={() => showToast("تم إرسال التنبيه!")} className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-amber-500/30 transition-all text-sm font-medium">
              <Bell className="w-4 h-4 text-amber-400" />
              إرسال تنبيه
            </button>
            <button onClick={() => showToast("بدأ التصدير...")} className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-blue-500/30 transition-all text-sm font-medium">
              <Download className="w-4 h-4 text-blue-400" />
              تصدير البيانات
            </button>
          </div>
        </div>

        {/* DEPARTMENTS TABLE */}
        <div className="glass-card overflow-hidden">
          <div className="p-6 border-b border-white/10 flex items-center justify-between">
            <h3 className="text-base font-bold text-white/90">أداء الأقسام</h3>
            <button className="text-xs font-medium text-purple-400 hover:text-purple-300 transition-colors">عرض التفاصيل</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse" dir="rtl">
              <thead>
                <tr className="bg-white/5 border-b border-white/10">
                  <th className="p-4 text-xs font-semibold text-white/50 w-48">القسم</th>
                  <th className="p-4 text-xs font-semibold text-white/50 text-center w-32">الموظفون</th>
                  <th className="p-4 text-xs font-semibold text-white/50 text-center w-32">متوسط الوعي</th>
                  <th className="p-4 text-xs font-semibold text-white/50">التقدم</th>
                  <th className="p-4 text-xs font-semibold text-white/50 text-center w-32">الحالة</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {departmentsData.map((dept, i) => (
                  <tr key={i} className="hover:bg-white/5 transition-colors">
                    <td className="p-4 font-medium text-sm text-white/90">{dept.name}</td>
                    <td className="p-4 text-center font-data text-white/70">{dept.users}</td>
                    <td className="p-4 text-center font-data font-bold text-white">{dept.score}<span className="text-xs text-white/30 font-sans">/100</span></td>
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
                          <div className={`h-full ${dept.barColor} rounded-full transition-all duration-1000`} style={{ width: `${dept.progress}%` }}></div>
                        </div>
                        <span className="text-xs font-data text-white/50 w-8">{dept.progress}%</span>
                      </div>
                    </td>
                    <td className="p-4 text-center">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-white/5 border border-white/10 ${dept.color}`}>
                        {dept.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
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
