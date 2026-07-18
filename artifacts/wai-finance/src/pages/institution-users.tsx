import React, { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { 
  LayoutDashboard, Users, CreditCard, FileText, Settings, LogOut, Building2,
  Search, Filter, Plus, MoreVertical, X, Check, Mail, Shield, ShieldAlert,
  AlertCircle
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

export default function InstitutionUsers() {
  const [toastMsg, setToastMsg] = useState("");
  const [isInviteOpen, setIsInviteOpen] = useState(false);
  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(""), 3000);
  };

  const users = [
    { name: 'أحمد صالح', email: 'ahmed@riyadtech.com', dept: 'تقنية المعلومات', role: 'مدير', status: 'نشط', lastActive: 'منذ ساعتين', score: 92 },
    { name: 'سارة محمد', email: 'sara@riyadtech.com', dept: 'المالية', role: 'محاسب', status: 'نشط', lastActive: 'منذ 5 ساعات', score: 88 },
    { name: 'خالد عبدالله', email: 'khalid@riyadtech.com', dept: 'الموارد البشرية', role: 'موظف', status: 'معلّق', lastActive: 'منذ أسبوع', score: 45 },
    { name: 'نورة العتيبي', email: 'noura@riyadtech.com', dept: 'التسويق', role: 'موظف', status: 'نشط', lastActive: 'منذ 10 دقائق', score: 78 },
    { name: 'فيصل المطيري', email: 'faisal@riyadtech.com', dept: 'المبيعات', role: 'موظف', status: 'مدعو', lastActive: '-', score: 0 },
    { name: 'لمى القحطاني', email: 'lama@riyadtech.com', dept: 'العمليات', role: 'موظف', status: 'نشط', lastActive: 'أمس', score: 65 },
    { name: 'عبدالرحمن الدوسري', email: 'abdul@riyadtech.com', dept: 'تقنية المعلومات', role: 'موظف', status: 'نشط', lastActive: 'منذ 3 أيام', score: 82 },
    { name: 'ريما السعيد', email: 'reema@riyadtech.com', dept: 'المالية', role: 'موظف', status: 'نشط', lastActive: 'اليوم', score: 94 },
    { name: 'محمد الشمري', email: 'mohammed@riyadtech.com', dept: 'المبيعات', role: 'موظف', status: 'معلّق', lastActive: 'منذ شهر', score: 30 },
    { name: 'عبير اليوسف', email: 'abeer@riyadtech.com', dept: 'الموارد البشرية', role: 'مدير', status: 'نشط', lastActive: 'الآن', score: 96 },
    { name: 'سعد العجمي', email: 'saad@riyadtech.com', dept: 'التسويق', role: 'موظف', status: 'نشط', lastActive: 'منذ يومين', score: 71 },
    { name: 'نواف العنزي', email: 'nawaf@riyadtech.com', dept: 'تقنية المعلومات', role: 'موظف', status: 'نشط', lastActive: 'أمس', score: 85 },
    { name: 'هلا السالم', email: 'hala@riyadtech.com', dept: 'المالية', role: 'محاسب', status: 'نشط', lastActive: 'منذ 4 ساعات', score: 89 },
    { name: 'تركي العبدالله', email: 'turki@riyadtech.com', dept: 'العمليات', role: 'موظف', status: 'مدعو', lastActive: '-', score: 0 },
    { name: 'منيرة الزهراني', email: 'munira@riyadtech.com', dept: 'تقنية المعلومات', role: 'موظف', status: 'نشط', lastActive: 'منذ ساعة', score: 79 }
  ];

  const getRoleBadge = (role: string) => {
    switch (role) {
      case 'مدير': return 'bg-purple-500/10 text-purple-400 border border-purple-500/20';
      case 'محاسب': return 'bg-blue-500/10 text-blue-400 border border-blue-500/20';
      default: return 'bg-white/5 text-white/70 border border-white/10';
    }
  };

  const getStatusDot = (status: string) => {
    switch (status) {
      case 'نشط': return 'bg-emerald-400';
      case 'معلّق': return 'bg-red-400';
      case 'مدعو': return 'bg-yellow-400';
      default: return 'bg-white/40';
    }
  };

  const getDeptColor = (dept: string) => {
    switch(dept) {
      case 'تقنية المعلومات': return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
      case 'المالية': return 'text-blue-400 bg-blue-400/10 border-blue-400/20';
      case 'الموارد البشرية': return 'text-purple-400 bg-purple-400/10 border-purple-400/20';
      case 'التسويق': return 'text-pink-400 bg-pink-400/10 border-pink-400/20';
      case 'المبيعات': return 'text-amber-400 bg-amber-400/10 border-amber-400/20';
      case 'العمليات': return 'text-cyan-400 bg-cyan-400/10 border-cyan-400/20';
      default: return 'text-white/70 bg-white/5 border-white/10';
    }
  };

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
            <h1 className="text-2xl font-bold text-white mb-1">إدارة المستخدمين</h1>
            <p className="text-white/50 text-sm">إدارة حسابات الموظفين، الأدوار، والصلاحيات.</p>
          </div>
          <button 
            onClick={() => setIsInviteOpen(true)}
            className="flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-emerald-600 text-white font-medium hover:opacity-90 transition-opacity shadow-lg shadow-purple-500/20"
          >
            <Plus className="w-5 h-5" />
            دعوة موظف
          </button>
        </header>

        {/* STATS ROW */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="glass-card p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
              <Users className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <p className="text-xs text-white/50 uppercase tracking-widest mb-1">مستخدمون نشطون</p>
              <p className="text-2xl font-data font-bold text-white">71</p>
            </div>
          </div>
          <div className="glass-card p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-yellow-500/10 flex items-center justify-center border border-yellow-500/20">
              <Mail className="w-5 h-5 text-yellow-400" />
            </div>
            <div>
              <p className="text-xs text-white/50 uppercase tracking-widest mb-1">مدعوون</p>
              <p className="text-2xl font-data font-bold text-white">8</p>
            </div>
          </div>
          <div className="glass-card p-4 flex items-center gap-4 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-red-500"></div>
            <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center border border-red-500/20">
              <AlertCircle className="w-5 h-5 text-red-400" />
            </div>
            <div>
              <p className="text-xs text-white/50 uppercase tracking-widest mb-1">معلّقون</p>
              <p className="text-2xl font-data font-bold text-red-400">2</p>
            </div>
            <span className="absolute top-4 left-4 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
            </span>
          </div>
        </div>

        {/* FILTERS */}
        <div className="glass-card p-2 flex flex-col md:flex-row gap-2">
          <div className="relative flex-1">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
            <input type="text" placeholder="بحث عن موظف، بريد إلكتروني..." className="w-full bg-white/5 border border-transparent focus:border-purple-500/30 rounded-lg py-2.5 pr-10 pl-4 text-sm text-white placeholder:text-white/30 outline-none transition-all" />
          </div>
          <div className="flex gap-2">
            <select className="bg-white/5 border border-white/5 rounded-lg py-2.5 px-4 text-sm text-white/70 outline-none appearance-none min-w-[120px] cursor-pointer hover:bg-white/10 transition-colors">
              <option value="">كل الأدوار</option>
              <option value="manager">مدير</option>
              <option value="accountant">محاسب</option>
              <option value="employee">موظف</option>
            </select>
            <select className="bg-white/5 border border-white/5 rounded-lg py-2.5 px-4 text-sm text-white/70 outline-none appearance-none min-w-[120px] cursor-pointer hover:bg-white/10 transition-colors">
              <option value="">كل الحالات</option>
              <option value="active">نشط</option>
              <option value="pending">معلّق</option>
              <option value="invited">مدعو</option>
            </select>
            <button className="bg-white/5 border border-white/5 rounded-lg py-2.5 px-4 text-sm text-white/70 hover:bg-white/10 transition-colors flex items-center justify-center">
              <Filter className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* USERS TABLE */}
        <div className="glass-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse" dir="rtl">
              <thead>
                <tr className="bg-white/5 border-b border-white/10">
                  <th className="p-4 text-xs font-semibold text-white/50 w-64">الموظف</th>
                  <th className="p-4 text-xs font-semibold text-white/50">القسم</th>
                  <th className="p-4 text-xs font-semibold text-white/50">الدور</th>
                  <th className="p-4 text-xs font-semibold text-white/50">الحالة</th>
                  <th className="p-4 text-xs font-semibold text-white/50">آخر نشاط</th>
                  <th className="p-4 text-xs font-semibold text-white/50">درجة الوعي</th>
                  <th className="p-4 text-xs font-semibold text-white/50 w-16 text-center">إجراءات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {users.map((user, i) => (
                  <tr key={i} className="hover:bg-white/5 transition-colors group">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-white/10 to-white/5 border border-white/10 flex items-center justify-center flex-shrink-0 text-sm font-bold text-white/80 shadow-sm">
                          {user.name.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-white/90">{user.name}</p>
                          <p className="text-xs text-white/40">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getDeptColor(user.dept)}`}>
                        {user.dept}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium ${getRoleBadge(user.role)}`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${getStatusDot(user.status)} shadow-sm`}></div>
                        <span className="text-sm text-white/70">{user.status}</span>
                      </div>
                    </td>
                    <td className="p-4 text-sm text-white/50">
                      {user.lastActive}
                    </td>
                    <td className="p-4">
                      {user.score > 0 ? (
                        <div className="flex items-center gap-3">
                          <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden w-24">
                            <div className="h-full bg-emerald-400 rounded-full" style={{ width: `${user.score}%` }}></div>
                          </div>
                          <span className="text-xs font-data text-white/70">{user.score}</span>
                        </div>
                      ) : (
                        <span className="text-xs text-white/30">-</span>
                      )}
                    </td>
                    <td className="p-4 text-center">
                      <button onClick={() => showToast(`خيارات ${user.name}`)} className="p-2 rounded-lg hover:bg-white/10 text-white/40 hover:text-white transition-colors">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-4 border-t border-white/10 flex items-center justify-between text-sm text-white/50">
            <span>عرض 1 إلى 15 من 87 موظف</span>
            <div className="flex gap-1">
              <button className="px-3 py-1 rounded hover:bg-white/5 transition-colors disabled:opacity-50">السابق</button>
              <button className="px-3 py-1 rounded bg-white/10 text-white">1</button>
              <button className="px-3 py-1 rounded hover:bg-white/5 transition-colors">2</button>
              <button className="px-3 py-1 rounded hover:bg-white/5 transition-colors">3</button>
              <button className="px-3 py-1 rounded hover:bg-white/5 transition-colors">...</button>
              <button className="px-3 py-1 rounded hover:bg-white/5 transition-colors">التالي</button>
            </div>
          </div>
        </div>

        {/* ROLE PERMISSIONS CARD */}
        <div className="glass-card overflow-hidden">
          <div className="p-6 border-b border-white/10">
            <h3 className="text-base font-bold text-white/90">صلاحيات الأدوار</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-center border-collapse" dir="rtl">
              <thead>
                <tr className="bg-white/5 border-b border-white/10">
                  <th className="p-4 text-xs font-semibold text-white/50 text-right w-1/3">الميزة</th>
                  <th className="p-4 text-xs font-semibold text-white/50">موظف</th>
                  <th className="p-4 text-xs font-semibold text-white/50">محاسب</th>
                  <th className="p-4 text-xs font-semibold text-white/50">مدير</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {[
                  { name: 'تسجيل المصروفات والأهداف', levels: [true, true, true] },
                  { name: 'عرض التقارير الشخصية', levels: [true, true, true] },
                  { name: 'عرض تقارير المؤسسة', levels: [false, true, true] },
                  { name: 'تصدير البيانات المالية', levels: [false, true, true] },
                  { name: 'دعوة مستخدمين جدد', levels: [false, false, true] },
                  { name: 'إدارة إعدادات المؤسسة', levels: [false, false, true] },
                ].map((perm, i) => (
                  <tr key={i} className="hover:bg-white/5 transition-colors">
                    <td className="p-4 text-sm text-white/80 text-right">{perm.name}</td>
                    {perm.levels.map((hasPerm, j) => (
                      <td key={j} className="p-4">
                        {hasPerm ? (
                          <Check className="w-4 h-4 text-emerald-400 mx-auto" />
                        ) : (
                          <X className="w-4 h-4 text-white/20 mx-auto" />
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* INVITE DIALOG OVERLAY */}
      {isInviteOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsInviteOpen(false)}></div>
          <div className="relative w-full max-w-md glass-strong p-6 rounded-2xl shadow-2xl border border-white/10 animate-scale-in">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white">دعوة موظف جديد</h2>
              <button onClick={() => setIsInviteOpen(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                <X className="w-5 h-5 text-white/60" />
              </button>
            </div>
            
            <form onSubmit={(e) => { e.preventDefault(); showToast("تم إرسال الدعوة بنجاح"); setIsInviteOpen(false); }} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-white/70 mb-1.5">البريد الإلكتروني</label>
                <input type="email" required placeholder="employee@riyadtech.com" className="w-full bg-white/5 border border-white/10 focus:border-purple-500/50 rounded-xl px-4 py-3 text-white placeholder:text-white/30 outline-none transition-all" />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-white/70 mb-1.5">القسم</label>
                <select required className="w-full bg-[#0F1433] border border-white/10 focus:border-purple-500/50 rounded-xl px-4 py-3 text-white outline-none transition-all cursor-pointer">
                  <option value="it">تقنية المعلومات</option>
                  <option value="finance">المالية</option>
                  <option value="hr">الموارد البشرية</option>
                  <option value="marketing">التسويق</option>
                  <option value="sales">المبيعات</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-white/70 mb-1.5">الدور</label>
                <select required className="w-full bg-[#0F1433] border border-white/10 focus:border-purple-500/50 rounded-xl px-4 py-3 text-white outline-none transition-all cursor-pointer">
                  <option value="employee">موظف (صلاحيات أساسية)</option>
                  <option value="accountant">محاسب (وصول للتقارير)</option>
                  <option value="manager">مدير (صلاحيات كاملة)</option>
                </select>
              </div>

              <div className="pt-4 flex gap-3">
                <button type="button" onClick={() => setIsInviteOpen(false)} className="flex-1 py-3 px-4 rounded-xl border border-white/10 hover:bg-white/5 text-white transition-all font-medium">
                  إلغاء
                </button>
                <button type="submit" className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-purple-600 to-emerald-600 hover:opacity-90 text-white transition-all font-medium shadow-lg shadow-purple-500/20">
                  إرسال الدعوة
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {toastMsg && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 glass-strong px-6 py-3 rounded-full animate-fade-up border border-purple-500/30 text-white shadow-2xl">
          {toastMsg}
        </div>
      )}
    </div>
  );
}
