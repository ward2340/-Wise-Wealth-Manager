import { useState } from "react";
import { useLocation } from "wouter";
import { Building2, Users, Target, Activity, FileText, Download, LogOut } from "lucide-react";
import { AreaChart, Area, BarChart, Bar, PieChart as RechartsPie, Pie, Cell, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { Button } from "@/components/ui/button";

const overviewData = [
  { name: "يناير", value: 65 },
  { name: "فبراير", value: 68 },
  { name: "مارس", value: 70 },
  { name: "أبريل", value: 72 },
  { name: "مايو", value: 76 },
  { name: "يونيو", value: 78 },
];

const distributionData = [
  { name: "مدخر", value: 40, color: "hsl(161, 93%, 30%)" },
  { name: "متوازن", value: 35, color: "hsl(263, 83%, 58%)" },
  { name: "مُنفق", value: 25, color: "hsl(38, 92%, 50%)" },
];

const scoreData = [
  { name: "0-20", count: 5 },
  { name: "21-40", count: 15 },
  { name: "41-60", count: 35 },
  { name: "61-80", count: 30 },
  { name: "81-100", count: 15 },
];

const departments = [
  { name: "المالية", score: 91 },
  { name: "تقنية المعلومات", score: 85 },
  { name: "الموارد البشرية", score: 78 },
  { name: "التسويق", score: 74 },
  { name: "المبيعات", score: 62 },
];

const reports = [
  "تقرير الوعي المالي الشهري",
  "تحليل سلوك الادخار",
  "مؤشرات الصحة المالية",
  "تقرير الدورات التدريبية",
  "توصيات AI للمؤسسة",
  "الملخص التنفيذي الربعي"
];

export default function InstitutionDashboardPage() {
  const [activeTab, setActiveTab] = useState("overview");
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-[#04030a] text-white font-sans dot-grid-bg flex flex-col">
      {/* Header */}
      <header className="h-20 bg-[#04030a]/80 backdrop-blur-xl border-b border-white/10 px-6 flex items-center justify-between sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-secondary/20 flex items-center justify-center glow-green border border-secondary/50">
            <Building2 className="w-5 h-5 text-secondary" />
          </div>
          <div>
            <h1 className="text-xl font-bold">شركة التقنية المتقدمة</h1>
            <p className="text-xs text-muted-foreground">لوحة تحكم المؤسسة</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={() => {
              localStorage.removeItem("wai-institution-complete");
              setLocation("/onboarding");
          }} className="text-muted-foreground hover:text-white">
            <LogOut className="w-4 h-4 ml-2" />
            تسجيل خروج
          </Button>
        </div>
      </header>

      <div className="flex-1 p-6 md:p-8 max-w-7xl mx-auto w-full space-y-8">
        {/* Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2 hide-scrollbar border-b border-white/10">
          {[
            { id: "overview", label: "نظرة عامة", icon: Activity },
            { id: "awareness", label: "الوعي المالي", icon: Target },
            { id: "departments", label: "الأقسام", icon: Users },
            { id: "reports", label: "التقارير", icon: FileText },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-3 border-b-2 transition-all whitespace-nowrap ${
                activeTab === tab.id 
                  ? "border-secondary text-secondary font-bold bg-secondary/5" 
                  : "border-transparent text-muted-foreground hover:text-white hover:bg-white/5"
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          {activeTab === "overview" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="glass-card p-6 border-secondary/30">
                  <p className="text-muted-foreground text-sm mb-2">إجمالي الموظفين</p>
                  <p className="text-3xl font-black">142</p>
                </div>
                <div className="glass-card p-6 border-primary/30 glow-purple relative overflow-hidden">
                  <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-primary/10 rounded-full blur-xl"></div>
                  <p className="text-muted-foreground text-sm mb-2">متوسط الوعي المالي</p>
                  <p className="text-3xl font-black text-primary">78/100</p>
                </div>
                <div className="glass-card p-6 border-white/10">
                  <p className="text-muted-foreground text-sm mb-2">موظفون نشطون</p>
                  <p className="text-3xl font-black text-secondary">85%</p>
                </div>
                <div className="glass-card p-6 border-white/10">
                  <p className="text-muted-foreground text-sm mb-2">تقارير شهرية</p>
                  <p className="text-3xl font-black">12</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="glass-card p-6 lg:col-span-2">
                  <h3 className="text-xl font-bold mb-6">مؤشر الوعي الجماعي (6 أشهر)</h3>
                  <div className="h-72 w-full" dir="ltr">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={overviewData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <defs>
                          <linearGradient id="inst-overview-grad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="hsl(161, 93%, 30%)" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="hsl(161, 93%, 30%)" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.1)" />
                        <XAxis dataKey="name" stroke="#94A3B8" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis stroke="#94A3B8" fontSize={12} tickLine={false} axisLine={false} />
                        <Tooltip contentStyle={{ backgroundColor: '#04030a', borderColor: 'rgba(255,255,255,0.1)' }} />
                        <Area type="monotone" dataKey="value" stroke="hsl(161, 93%, 30%)" strokeWidth={3} fill="url(#inst-overview-grad)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="glass-card p-6">
                  <h3 className="text-xl font-bold mb-6">توزيع السلوك المالي</h3>
                  <div className="h-64 w-full" dir="ltr">
                    <ResponsiveContainer width="100%" height="100%">
                      <RechartsPie>
                        <Pie
                          data={distributionData}
                          innerRadius={60}
                          outerRadius={80}
                          paddingAngle={5}
                          dataKey="value"
                          stroke="none"
                        >
                          {distributionData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip contentStyle={{ backgroundColor: '#04030a', borderColor: 'rgba(255,255,255,0.1)' }} />
                      </RechartsPie>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex justify-center gap-4 mt-4 text-sm">
                    {distributionData.map(d => (
                      <div key={d.name} className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: d.color }}></div>
                        <span>{d.name} ({d.value}%)</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "awareness" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="glass-card p-8 flex flex-col items-center justify-center">
                  <div className="relative w-48 h-48">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="8" />
                      <circle 
                        cx="50" cy="50" r="45" 
                        fill="none" 
                        stroke="hsl(263, 83%, 58%)" 
                        strokeWidth="8" 
                        strokeDasharray={`${2 * Math.PI * 45}`}
                        strokeDashoffset={`${2 * Math.PI * 45 * (1 - 0.78)}`}
                        className="transition-all duration-1000 ease-out"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-5xl font-black text-primary">78</span>
                      <span className="text-sm text-muted-foreground mt-1">النتيجة الكلية</span>
                    </div>
                  </div>
                </div>
                
                <div className="glass-card p-6 md:col-span-2">
                  <h3 className="text-xl font-bold mb-6">توزيع درجات الموظفين</h3>
                  <div className="h-64 w-full" dir="ltr">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={scoreData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.1)" />
                        <XAxis dataKey="name" stroke="#94A3B8" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis stroke="#94A3B8" fontSize={12} tickLine={false} axisLine={false} />
                        <Tooltip contentStyle={{ backgroundColor: '#04030a', borderColor: 'rgba(255,255,255,0.1)' }} cursor={{ fill: 'rgba(255,255,255,0.05)' }} />
                        <Bar dataKey="count" fill="hsl(263, 83%, 58%)" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "departments" && (
            <div className="glass-card p-6">
              <h3 className="text-xl font-bold mb-6">أداء الأقسام</h3>
              <div className="space-y-6">
                {departments.map(dept => (
                  <div key={dept.name} className="space-y-2">
                    <div className="flex justify-between items-end">
                      <span className="font-bold text-lg">{dept.name}</span>
                      <span className={`font-black ${dept.score > 80 ? 'text-secondary' : dept.score > 70 ? 'text-primary' : 'text-orange-500'}`}>
                        {dept.score}%
                      </span>
                    </div>
                    <div className="h-3 w-full bg-white/10 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-1000 ${
                          dept.score > 80 ? 'bg-secondary' : dept.score > 70 ? 'bg-primary' : 'bg-orange-500'
                        }`}
                        style={{ width: `${dept.score}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "reports" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {reports.map((report, i) => (
                <div key={i} className="glass-card p-6 flex flex-col h-full hover:bg-white/5 transition-colors">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <FileText className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-bold mb-2 flex-1">{report}</h3>
                  <p className="text-sm text-muted-foreground mb-6">يوليو 2026</p>
                  <Button variant="outline" className="w-full border-white/20 hover:bg-white/10 gap-2 text-white">
                    <Download className="w-4 h-4" /> تحميل PDF
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
