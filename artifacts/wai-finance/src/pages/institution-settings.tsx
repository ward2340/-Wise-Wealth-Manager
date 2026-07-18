import React, { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { 
  LayoutDashboard, Users, CreditCard, FileText, Settings, LogOut, Building2,
  Upload, MapPin, Shield, Zap, RefreshCw, Key, ShieldCheck, Check, Globe,
  Sparkles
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

export default function InstitutionSettings() {
  const [toastMsg, setToastMsg] = useState("");
  const [activeTab, setActiveTab] = useState('profile');
  
  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(""), 3000);
  };

  const tabs = [
    { id: 'profile', label: 'الملف التعريفي' },
    { id: 'customization', label: 'التخصيص' },
    { id: 'branches', label: 'الفروع' },
    { id: 'security', label: 'الأمان' },
    { id: 'integrations', label: 'المتكاملات' },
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
        <header className="mb-6">
          <h1 className="text-2xl font-bold text-white mb-1">إعدادات المؤسسة</h1>
          <p className="text-white/50 text-sm">تخصيص وإدارة حساب مؤسستك والأنظمة المرتبطة.</p>
        </header>

        {/* TABS */}
        <div className="flex gap-2 border-b border-white/10 pb-4 overflow-x-auto">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${
                activeTab === tab.id 
                ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30' 
                : 'text-white/50 hover:bg-white/5 hover:text-white/90'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* CONTENT AREA */}
        <div className="mt-6">
          
          {/* TAB 1: PROFILE */}
          {activeTab === 'profile' && (
            <div className="glass-card p-8 max-w-3xl animate-fade-up">
              <h3 className="text-lg font-bold text-white mb-6">البيانات الأساسية للمؤسسة</h3>
              <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); showToast("تم حفظ البيانات بنجاح"); }}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-white/70 mb-2">اسم المؤسسة</label>
                    <input type="text" defaultValue="شركة الرياض للتقنية" className="w-full bg-white/5 border border-white/10 focus:border-purple-500/50 rounded-xl px-4 py-3 text-white outline-none transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-white/70 mb-2">رقم السجل التجاري</label>
                    <input type="text" defaultValue="1010543210" className="w-full bg-white/5 border border-white/10 focus:border-purple-500/50 rounded-xl px-4 py-3 text-white outline-none transition-all font-data" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-white/70 mb-2">البريد الإلكتروني للمؤسسة</label>
                    <input type="email" defaultValue="info@riyadtech.com" className="w-full bg-white/5 border border-white/10 focus:border-purple-500/50 rounded-xl px-4 py-3 text-white outline-none transition-all text-left" dir="ltr" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-white/70 mb-2">رقم الجوال</label>
                    <input type="tel" defaultValue="+966 50 123 4567" className="w-full bg-white/5 border border-white/10 focus:border-purple-500/50 rounded-xl px-4 py-3 text-white outline-none transition-all text-left" dir="ltr" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-white/70 mb-2">عدد الموظفين</label>
                    <select className="w-full bg-[#0F1433] border border-white/10 focus:border-purple-500/50 rounded-xl px-4 py-3 text-white outline-none transition-all">
                      <option>51 - 200 موظف</option>
                      <option>1 - 50 موظف</option>
                      <option>201 - 500 موظف</option>
                      <option>أكثر من 500</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-white/70 mb-2">قطاع النشاط</label>
                    <select className="w-full bg-[#0F1433] border border-white/10 focus:border-purple-500/50 rounded-xl px-4 py-3 text-white outline-none transition-all">
                      <option>تقنية المعلومات والاتصالات</option>
                      <option>المالية والبنوك</option>
                      <option>التجزئة</option>
                      <option>الرعاية الصحية</option>
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-white/70 mb-2">العنوان</label>
                    <input type="text" defaultValue="طريق الملك فهد، العليا، الرياض" className="w-full bg-white/5 border border-white/10 focus:border-purple-500/50 rounded-xl px-4 py-3 text-white outline-none transition-all" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-white/70 mb-2">الموقع الإلكتروني</label>
                    <input type="url" defaultValue="https://riyadtech.com" className="w-full bg-white/5 border border-white/10 focus:border-purple-500/50 rounded-xl px-4 py-3 text-white outline-none transition-all text-left" dir="ltr" />
                  </div>
                </div>
                <div className="flex justify-end pt-4 border-t border-white/10">
                  <button type="submit" className="px-8 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-emerald-600 hover:opacity-90 text-white font-medium transition-all shadow-lg shadow-purple-500/20">
                    حفظ التغييرات
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* TAB 2: CUSTOMIZATION (White Label) */}
          {activeTab === 'customization' && (
            <div className="glass-card p-8 max-w-3xl animate-fade-up border border-purple-500/20">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-bold text-purple-400 flex items-center gap-2">
                    <Sparkles className="w-5 h-5" /> العلامة التجارية الخاصة (White Label)
                  </h3>
                  <p className="text-sm text-white/50 mt-1">تخصيص شكل المنصة لتطابق هوية مؤسستك.</p>
                </div>
                <button onClick={() => showToast("ميزة المعاينة متاحة في خطة Enterprise")} className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/80 text-sm transition-colors border border-white/10">
                  معاينة المنصة
                </button>
              </div>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-white/70 mb-2">شعار المؤسسة</label>
                  <div className="w-full h-32 border-2 border-dashed border-white/20 rounded-xl bg-white/5 flex flex-col items-center justify-center cursor-pointer hover:bg-white/10 hover:border-purple-500/50 transition-all">
                    <Upload className="w-6 h-6 text-white/40 mb-2" />
                    <span className="text-sm text-white/60">اسحب الشعار هنا أو انقر للرفع</span>
                    <span className="text-xs text-white/30 mt-1">PNG, JPG (شفاف، مقاس 256x256)</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-white/70 mb-2">اسم المنصة المخصص</label>
                    <input type="text" defaultValue="Riyad Fintech" className="w-full bg-white/5 border border-white/10 focus:border-purple-500/50 rounded-xl px-4 py-3 text-white outline-none transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-white/70 mb-2">نطاق مخصص</label>
                    <div className="relative">
                      <Globe className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
                      <input type="text" defaultValue="app.riyadtech.com" className="w-full bg-white/5 border border-white/10 focus:border-purple-500/50 rounded-xl px-4 py-3 pr-10 text-white outline-none transition-all text-left" dir="ltr" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-white/70 mb-2">اللون الأساسي</label>
                    <div className="flex gap-3">
                      <input type="color" defaultValue="#8B5CF6" className="w-12 h-12 rounded bg-transparent border-0 p-0 cursor-pointer" />
                      <input type="text" defaultValue="#8B5CF6" className="flex-1 bg-white/5 border border-white/10 focus:border-purple-500/50 rounded-xl px-4 py-3 text-white outline-none font-data" dir="ltr" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-white/70 mb-2">اللون الثانوي</label>
                    <div className="flex gap-3">
                      <input type="color" defaultValue="#10B981" className="w-12 h-12 rounded bg-transparent border-0 p-0 cursor-pointer" />
                      <input type="text" defaultValue="#10B981" className="flex-1 bg-white/5 border border-white/10 focus:border-purple-500/50 rounded-xl px-4 py-3 text-white outline-none font-data" dir="ltr" />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-white/70 mb-2">رسالة الترحيب المخصصة للموظفين</label>
                  <textarea rows={3} defaultValue="أهلاً بك في منصة الوعي المالي لشركة الرياض للتقنية. نحن نهتم بمستقبلك المالي." className="w-full bg-white/5 border border-white/10 focus:border-purple-500/50 rounded-xl px-4 py-3 text-white outline-none transition-all resize-none"></textarea>
                </div>
                
                <div className="flex justify-end pt-4 border-t border-white/10">
                  <button onClick={() => showToast("تم حفظ التخصيص")} className="px-8 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-medium transition-all shadow-lg shadow-purple-500/20">
                    حفظ التخصيص
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: BRANCHES */}
          {activeTab === 'branches' && (
            <div className="space-y-6 animate-fade-up max-w-4xl">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-white">إدارة الفروع</h3>
                <button onClick={() => showToast("نافذة إضافة فرع جديد")} className="px-4 py-2 rounded-lg bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 transition-colors border border-emerald-500/30 text-sm font-medium flex items-center gap-2">
                  + فرع جديد
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { name: "الرياض", type: "الرئيسية", users: 45, status: "نشط", icon: MapPin },
                  { name: "جدة", type: "فرع 1", users: 28, status: "نشط", icon: MapPin },
                  { name: "الدمام", type: "فرع 2", users: 14, status: "نشط", icon: MapPin },
                ].map((branch, i) => (
                  <div key={i} className="glass-card p-5 hover:border-purple-500/30 transition-all">
                    <div className="flex justify-between items-start mb-4">
                      <div className="w-10 h-10 rounded-full bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
                        <branch.icon className="w-5 h-5 text-purple-400" />
                      </div>
                      <span className="px-2 py-1 bg-emerald-500/10 text-emerald-400 text-xs font-bold rounded">
                        {branch.status}
                      </span>
                    </div>
                    <h4 className="text-lg font-bold text-white">{branch.name} <span className="text-sm font-normal text-white/40">- {branch.type}</span></h4>
                    <p className="text-sm text-white/60 mt-1 mb-4"><span className="font-data font-bold text-white">{branch.users}</span> موظف</p>
                    <button className="w-full py-2 text-sm text-center text-purple-400 border border-purple-500/30 rounded-lg hover:bg-purple-500/10 transition-colors">
                      إدارة الفرع
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: SECURITY */}
          {activeTab === 'security' && (
            <div className="glass-card p-8 max-w-3xl animate-fade-up">
              <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-400" /> إعدادات الأمان
              </h3>
              
              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 border border-white/10 rounded-xl bg-white/5">
                  <div>
                    <h4 className="text-white font-medium">المصادقة الثنائية (2FA) للموظفين</h4>
                    <p className="text-sm text-white/50 mt-1">إلزام جميع الموظفين بتفعيل المصادقة الثنائية للدخول.</p>
                  </div>
                  <div className="relative inline-block w-12 h-6 rounded-full bg-emerald-500 cursor-pointer" onClick={() => showToast("تم تحديث الإعداد")}>
                    <span className="absolute left-1 top-1 w-4 h-4 rounded-full bg-white transition-transform transform translate-x-6"></span>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 border border-white/10 rounded-xl bg-white/5 opacity-70">
                  <div>
                    <h4 className="text-white font-medium flex items-center gap-2">
                      تسجيل الدخول الموحد (SSO)
                      <span className="px-2 py-0.5 bg-amber-500/20 text-amber-400 text-[10px] rounded border border-amber-500/30">Enterprise only</span>
                    </h4>
                    <p className="text-sm text-white/50 mt-1">الربط مع أنظمة الهوية مثل Azure AD أو Okta.</p>
                  </div>
                  <div className="relative inline-block w-12 h-6 rounded-full bg-white/20 cursor-not-allowed">
                    <span className="absolute left-1 top-1 w-4 h-4 rounded-full bg-white/50 transition-transform"></span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4">
                  <div>
                    <label className="block text-sm font-medium text-white/70 mb-2">سياسة كلمة المرور</label>
                    <select className="w-full bg-[#0F1433] border border-white/10 focus:border-purple-500/50 rounded-xl px-4 py-3 text-white outline-none">
                      <option>قوية (حروف، أرقام، رموز، 8+)</option>
                      <option>متوسطة (حروف، أرقام، 8+)</option>
                      <option>عادية (أي حرف، 6+)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-white/70 mb-2">مدة الجلسة التلقائية</label>
                    <select className="w-full bg-[#0F1433] border border-white/10 focus:border-purple-500/50 rounded-xl px-4 py-3 text-white outline-none">
                      <option>8 ساعات (مستحسن)</option>
                      <option>4 ساعات</option>
                      <option>ساعة واحدة</option>
                      <option>حتى إغلاق المتصفح</option>
                    </select>
                  </div>
                </div>

                <div className="pt-6 border-t border-white/10">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-white font-bold">سجل الأنشطة الأخير</h4>
                    <button className="text-sm text-purple-400 hover:text-purple-300">عرض السجل كاملاً</button>
                  </div>
                  <div className="space-y-3">
                    {[
                      { ip: "192.168.1.1", action: "تسجيل دخول مسؤول", time: "قبل ساعتين", status: "ناجح" },
                      { ip: "10.0.0.5", action: "تعديل إعدادات الدفع", time: "أمس، 14:30", status: "ناجح" },
                      { ip: "Unknown", action: "محاولة دخول فاشلة", time: "أمس، 09:15", status: "فشل", error: true },
                    ].map((log, i) => (
                      <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/5">
                        <div className="flex flex-col">
                          <span className="text-sm font-medium text-white">{log.action}</span>
                          <span className="text-xs text-white/40 font-data">{log.ip}</span>
                        </div>
                        <div className="flex flex-col items-end">
                          <span className={`text-xs font-bold ${log.error ? 'text-red-400' : 'text-emerald-400'}`}>{log.status}</span>
                          <span className="text-xs text-white/50">{log.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: INTEGRATIONS */}
          {activeTab === 'integrations' && (
            <div className="space-y-6 animate-fade-up max-w-5xl">
              <div>
                <h3 className="text-lg font-bold text-white mb-2">الأنظمة المتكاملة</h3>
                <p className="text-sm text-white/50 mb-6">اربط حساب وعي بأنظمة المؤسسة الداخلية لأتمتة إضافة الموظفين وتحديث بيانات الرواتب.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                
                {/* SAP */}
                <div className="glass-card p-6 flex flex-col justify-between border-emerald-500/30 shadow-[0_0_20px_rgba(16,185,129,0.05)] relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-3">
                    <span className="flex items-center gap-1 text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-1 rounded font-bold border border-emerald-500/30">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-400"></div> متصل
                    </span>
                  </div>
                  <div>
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center mb-4 shadow-lg text-white font-bold text-xl">SAP</div>
                    <h4 className="text-lg font-bold text-white mb-1">SAP HR</h4>
                    <p className="text-sm text-white/50 mb-6 leading-relaxed">مزامنة تلقائية لبيانات الموظفين، الأقسام، والمسميات الوظيفية يومياً.</p>
                  </div>
                  <div className="flex gap-2">
                    <button className="flex-1 py-2 rounded-lg border border-white/20 hover:bg-white/5 text-white/80 text-sm transition-colors">إعدادات</button>
                    <button onClick={() => showToast("تم طلب قطع الاتصال")} className="py-2 px-4 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 text-sm transition-colors">قطع</button>
                  </div>
                </div>

                {/* Microsoft 365 */}
                <div className="glass-card p-6 flex flex-col justify-between border-emerald-500/30 shadow-[0_0_20px_rgba(16,185,129,0.05)] relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-3">
                    <span className="flex items-center gap-1 text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-1 rounded font-bold border border-emerald-500/30">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-400"></div> متصل
                    </span>
                  </div>
                  <div>
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mb-4 shadow-lg text-white font-bold text-xl">M365</div>
                    <h4 className="text-lg font-bold text-white mb-1">Microsoft 365</h4>
                    <p className="text-sm text-white/50 mb-6 leading-relaxed">تسجيل دخول موحد (SSO) واستيراد جهات الاتصال للدعوات.</p>
                  </div>
                  <div className="flex gap-2">
                    <button className="flex-1 py-2 rounded-lg border border-white/20 hover:bg-white/5 text-white/80 text-sm transition-colors">إعدادات</button>
                    <button onClick={() => showToast("تم طلب قطع الاتصال")} className="py-2 px-4 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 text-sm transition-colors">قطع</button>
                  </div>
                </div>

                {/* Oracle */}
                <div className="glass-card p-6 flex flex-col justify-between hover:border-purple-500/30 transition-all">
                  <div>
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center mb-4 shadow-lg text-white font-bold text-xl">ORCL</div>
                    <h4 className="text-lg font-bold text-white mb-1">Oracle Finance</h4>
                    <p className="text-sm text-white/50 mb-6 leading-relaxed">مزامنة الرواتب والبدلات لتقديم استشارات مالية دقيقة.</p>
                  </div>
                  <button onClick={() => showToast("جاري التوجيه لصفحة الربط")} className="w-full py-2 rounded-lg bg-gradient-to-r from-purple-600 to-emerald-600 hover:opacity-90 text-white font-medium text-sm transition-all shadow-md">
                    اتصال
                  </button>
                </div>

                {/* Salesforce */}
                <div className="glass-card p-6 flex flex-col justify-between hover:border-purple-500/30 transition-all">
                  <div>
                    <div className="w-14 h-14 rounded-xl bg-[#00A1E0] flex items-center justify-center mb-4 shadow-lg text-white font-bold text-xl">SF</div>
                    <h4 className="text-lg font-bold text-white mb-1">Salesforce</h4>
                    <p className="text-sm text-white/50 mb-6 leading-relaxed">تتبع عمولات فريق المبيعات لدمجها في التخطيط المالي.</p>
                  </div>
                  <button onClick={() => showToast("جاري التوجيه لصفحة الربط")} className="w-full py-2 rounded-lg border border-purple-500/50 text-purple-400 hover:bg-purple-500/10 font-medium text-sm transition-all">
                    اتصال
                  </button>
                </div>

                {/* Custom API */}
                <div className="glass-card p-6 flex flex-col items-center justify-center border-2 border-dashed border-white/20 hover:border-purple-500/50 cursor-pointer group transition-all min-h-[220px]" onClick={() => showToast("نافذة إنشاء مفتاح API")}>
                  <div className="w-14 h-14 rounded-full bg-white/5 group-hover:bg-purple-500/20 flex items-center justify-center mb-4 transition-colors">
                    <Key className="w-6 h-6 text-white/40 group-hover:text-purple-400 transition-colors" />
                  </div>
                  <h4 className="text-base font-bold text-white mb-1">نظام مخصص (API)</h4>
                  <p className="text-xs text-white/50 text-center max-w-[200px]">قم بإنشاء مفاتيح API لربط أنظمتك الداخلية الخاصة.</p>
                  <span className="mt-4 text-sm font-medium text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                    إنشاء مفتاح <Zap className="w-3 h-3" />
                  </span>
                </div>

              </div>
            </div>
          )}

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
