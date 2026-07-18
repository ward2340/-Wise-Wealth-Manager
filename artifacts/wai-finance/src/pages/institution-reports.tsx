import React, { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { 
  LayoutDashboard, Users, CreditCard, FileText, Settings, LogOut, Building2,
  Download, FileSpreadsheet, Sparkles, Medal, FileDown, Calendar, TrendingUp
} from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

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

export default function InstitutionReports() {
  const [toastMsg, setToastMsg] = useState("");
  const [activeTab, setActiveTab] = useState("month");
  
  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(""), 3000);
  };

  const trendData = [
    { name: 'يناير', value: 58 },
    { name: 'فبراير', value: 62 },
    { name: 'مارس', value: 67 },
    { name: 'أبريل', value: 70 },
    { name: 'مايو', value: 72 },
    { name: 'يونيو', value: 74 },
  ];

  const deptData = [
    { name: 'المالية', score: 91 },
    { name: 'تقنية المعلومات', score: 85 },
    { name: 'الموارد البشرية', score: 78 },
    { name: 'التسويق', score: 74 },
    { name: 'المبيعات', score: 62 },
    { name: 'العمليات', score: 55 },
  ];

  const reportsList = [
    { title: "تقرير الوعي المالي الشهري", desc: "أداء 87 موظف - ملخص الدرجات", type: "PDF", icon: FileDown, color: "text-red-400", bg: "bg-red-400/10", border: "border-red-400/20" },
    { title: "تحليل سلوك الادخار", desc: "الربع الثاني 2026 - بيانات تفصيلية", type: "Excel", icon: FileSpreadsheet, color: "text-emerald-400", bg: "bg-emerald-400/10", border: "border-emerald-400/20" },
    { title: "مؤشرات الصحة المالية", desc: "يوليو 2026 - لوحة القيادة", type: "PDF", icon: FileDown, color: "text-red-400", bg: "bg-red-400/10", border: "border-red-400/20" },
    { title: "تقرير الدورات التدريبية", desc: "أداء الموظفين في 6 دورات منجزة", type: "Excel", icon: FileSpreadsheet, color: "text-emerald-400", bg: "bg-emerald-400/10", border: "border-emerald-400/20" },
    { title: "توصيات AI للمؤسسة", desc: "تحليل ذكي لشهر يوليو 2026", type: "PDF", badge: "AI", icon: Sparkles, color: "text-purple-400", bg: "bg-purple-400/10", border: "border-purple-400/20", glow: true },
    { title: "الملخص التنفيذي الربعي", desc: "مقارنة شاملة للربع الثاني 2026", type: "PDF", badge: "مميز", icon: Medal, color: "text-amber-400", bg: "bg-amber-400/10", border: "border-amber-400/20" },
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
            <h1 className="text-2xl font-bold text-white mb-1">تقارير المؤسسة</h1>
            <p className="text-white/50 text-sm">استعرض وحمّل تقارير الأداء المالي لمؤسستك وموظفيك.</p>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => showToast("تصدير تقرير PDF مجمع...")} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20 transition-all text-sm font-medium">
              <FileDown className="w-4 h-4" /> PDF مجمع
            </button>
            <button onClick={() => showToast("تصدير جميع البيانات بصيغة Excel...")} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20 transition-all text-sm font-medium">
              <FileSpreadsheet className="w-4 h-4" /> Excel خام
            </button>
          </div>
        </header>

        {/* PERIOD SELECTOR */}
        <div className="glass-card p-1 inline-flex rounded-xl">
          {[
            { id: "month", label: "هذا الشهر" },
            { id: "q2", label: "Q2 2026" },
            { id: "h1", label: "النصف الأول" },
            { id: "year", label: "2026" },
          ].map(tab => (
            <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === tab.id ? 'bg-white/10 text-white shadow-sm' : 'text-white/50 hover:text-white/80 hover:bg-white/5'}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* EXECUTIVE SUMMARY */}
        <div className="glass-strong border border-purple-500/20 p-6 md:p-8 rounded-2xl relative overflow-hidden">
          <div className="absolute -left-20 -top-20 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl"></div>
          <div className="relative z-10">
            <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-purple-400" /> ملخص تنفيذي — شركة الرياض للتقنية — يوليو 2026
            </h2>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="border-r border-white/10 pr-4 first:border-0 first:pr-0">
                <p className="text-sm text-white/50 mb-1">إجمالي الموظفين</p>
                <p className="text-3xl font-data font-bold text-white">87</p>
              </div>
              <div className="border-r border-white/10 pr-4 first:border-0 first:pr-0">
                <p className="text-sm text-white/50 mb-1">متوسط الوعي</p>
                <p className="text-3xl font-data font-bold text-emerald-400">74%</p>
              </div>
              <div className="border-r border-white/10 pr-4 first:border-0 first:pr-0">
                <p className="text-sm text-white/50 mb-1">نسبة المشاركة</p>
                <p className="text-3xl font-data font-bold text-blue-400">81.6%</p>
              </div>
              <div className="border-r border-white/10 pr-4 first:border-0 first:pr-0">
                <p className="text-sm text-white/50 mb-1">تحسن ربعي</p>
                <p className="text-3xl font-data font-bold text-purple-400 flex items-center gap-1">
                  +12% <TrendingUp className="w-4 h-4" />
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CHARTS ROW */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="glass-card p-6">
            <h3 className="text-base font-bold text-white/90 mb-6">تطور الوعي المالي للمؤسسة</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="irep-trend-grad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                  <XAxis dataKey="name" stroke="rgba(255,255,255,0.4)" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis stroke="rgba(255,255,255,0.4)" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{background:'rgba(5,9,31,0.9)',border:'1px solid rgba(16,185,129,0.3)',borderRadius:'12px',color:'white'}} itemStyle={{color:'white'}} />
                  <Area type="monotone" dataKey="value" stroke="#10B981" strokeWidth={3} fillOpacity={1} fill="url(#irep-trend-grad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="glass-card p-6">
            <h3 className="text-base font-bold text-white/90 mb-6">مقارنة الأقسام</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={deptData} layout="vertical" margin={{ top: 0, right: 0, left: 40, bottom: 0 }}>
                  <defs>
                    <linearGradient id="irep-dept-grad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#8B5CF6"/>
                      <stop offset="100%" stopColor="#3B82F6"/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" horizontal={false} />
                  <XAxis type="number" domain={[0, 100]} stroke="rgba(255,255,255,0.4)" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis type="category" dataKey="name" stroke="rgba(255,255,255,0.7)" fontSize={11} tickLine={false} axisLine={false} width={100} />
                  <Tooltip contentStyle={{background:'rgba(5,9,31,0.9)',border:'1px solid rgba(139,92,246,0.3)',borderRadius:'12px',color:'white'}} itemStyle={{color:'white'}} cursor={{fill: 'rgba(255,255,255,0.05)'}} />
                  <Bar dataKey="score" fill="url(#irep-dept-grad)" radius={[0, 4, 4, 0]} barSize={20} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* DOWNLOADABLE REPORTS GRID */}
        <div>
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Download className="w-5 h-5 text-purple-400" /> مكتبة التقارير الجاهزة
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {reportsList.map((report, i) => (
              <div key={i} className={`glass-card p-5 group hover:-translate-y-1 transition-all cursor-pointer ${report.glow ? 'border-purple-500/40 shadow-[0_0_20px_rgba(139,92,246,0.15)]' : ''}`} onClick={() => showToast(`جارٍ تحميل ${report.title}...`)}>
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-10 h-10 rounded-xl ${report.bg} border ${report.border} flex items-center justify-center`}>
                    <report.icon className={`w-5 h-5 ${report.color}`} />
                  </div>
                  {report.badge && (
                    <span className={`text-[10px] font-bold px-2 py-1 rounded border ${report.bg} ${report.color} ${report.border}`}>
                      {report.badge}
                    </span>
                  )}
                </div>
                <h4 className="text-white font-bold mb-1 group-hover:text-purple-300 transition-colors">{report.title}</h4>
                <p className="text-xs text-white/50 mb-4">{report.desc}</p>
                <div className="flex items-center justify-between border-t border-white/10 pt-3">
                  <span className="text-xs font-medium text-white/40">{report.type}</span>
                  <span className="text-xs font-medium text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    تحميل الآن
                  </span>
                </div>
              </div>
            ))}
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
