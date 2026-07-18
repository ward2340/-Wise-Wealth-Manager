import React from "react";
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer } from "recharts";
import { LayoutGrid, ArrowRightLeft, Target, Wallet, AlertOctagon, Users, GraduationCap, BrainCircuit, BarChart3, Bell, User, Search } from "lucide-react";

const NAV_ITEMS = [
  { label: "المركز", icon: LayoutGrid, active: true },
  { label: "المعاملات", icon: ArrowRightLeft },
  { label: "الأهداف المالية", icon: Target },
  { label: "الميزانية", icon: Wallet },
  { label: "الإنذار المالي", icon: AlertOctagon },
  { label: "التوأم المالي", icon: Users },
  { label: "الساحة", icon: Users },
  { label: "الأكاديمية", icon: GraduationCap },
  { label: "وعي AI", icon: BrainCircuit },
  { label: "التحليلات", icon: BarChart3 },
];

const KPI_DATA = [
  { label: "الرصيد الكلي", value: "25,521", unit: "ر.س" },
  { label: "دخل الشهر", value: "9,700", unit: "ر.س" },
  { label: "مصروفات الشهر", value: "3,739", unit: "ر.س" },
  { label: "نسبة الادخار", value: "61.5", unit: "%" },
];

const CHART_DATA = [
  { name: "يناير", value: 18000 },
  { name: "فبراير", value: 19500 },
  { name: "مارس", value: 21000 },
  { name: "أبريل", value: 22800 },
  { name: "مايو", value: 24100 },
  { name: "يونيو", value: 25521 },
];

const TRANSACTIONS = [
  { name: "صيدلية الدواء", amount: "-125", date: "١٥ يونيو", type: "expense" },
  { name: "راتب شهر يونيو", amount: "+9,700", date: "١٢ يونيو", type: "income" },
  { name: "مطعم الرياض", amount: "-89", date: "١٠ يونيو", type: "expense" },
  { name: "فاتورة الكهرباء", amount: "-320", date: "٠٨ يونيو", type: "expense" },
  { name: "تحويل لصندوق الطوارئ", amount: "+500", date: "٠٥ يونيو", type: "income" },
];

export default function ObsidianDashboard() {
  return (
    <div dir="rtl" className="flex h-screen w-full bg-[#080810] text-[#F0F2FF] overflow-hidden font-sans">
      
      {/* Sidebar */}
      <div 
        className="w-64 flex-shrink-0 flex flex-col bg-[#0C0C1A]"
        style={{ borderLeft: "1px solid rgba(255,255,255,0.05)" }}
      >
        <div className="h-20 flex items-center px-8 border-b border-[rgba(255,255,255,0.05)]">
          <div className="text-[#C9A84C] text-2xl font-['Space_Grotesk'] font-bold tracking-wider">
            وعي
          </div>
        </div>

        <nav className="flex-1 py-8 px-4 flex flex-col gap-1">
          {NAV_ITEMS.map((item, idx) => (
            <div 
              key={idx}
              className={`flex items-center px-4 h-[40px] cursor-pointer transition-all ${
                item.active 
                  ? "bg-[rgba(201,168,76,0.06)] text-[#C9A84C]" 
                  : "text-[#6B7280] hover:bg-[rgba(255,255,255,0.03)] hover:text-[#F0F2FF]"
              }`}
              style={{
                borderRight: item.active ? "2px solid #C9A84C" : "2px solid transparent"
              }}
            >
              {item.active && (
                <div className="absolute right-4 w-1 h-1 rounded-full bg-[#C9A84C]" />
              )}
              <span className={`text-sm ${item.active ? "font-medium" : "font-normal"} mr-4`}>
                {item.label}
              </span>
            </div>
          ))}
        </nav>
        
        <div className="p-8 border-t border-[rgba(255,255,255,0.05)]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full flex items-center justify-center bg-[#080810] border border-[#C9A84C]">
              <User className="w-5 h-5 text-[#C9A84C]" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm text-[#F0F2FF]">فهد العتيبي</span>
              <span className="text-xs text-[#6B7280]">الرئيس التنفيذي</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        
        {/* Header */}
        <header className="h-20 flex-shrink-0 flex items-center justify-between px-10 bg-[#080810] border-b border-[rgba(255,255,255,0.05)]">
          <div className="flex items-center gap-4 text-[#6B7280]">
            <Search className="w-5 h-5 cursor-pointer hover:text-[#F0F2FF] transition-colors" />
            <input 
              type="text" 
              placeholder="البحث في المنصة..." 
              className="bg-transparent border-none outline-none text-sm w-64 text-[#F0F2FF] placeholder-[#6B7280]"
            />
          </div>
          <div className="flex items-center gap-6">
            <div className="relative cursor-pointer text-[#6B7280] hover:text-[#F0F2FF] transition-colors">
              <Bell className="w-5 h-5" />
              <div className="absolute top-0 right-0 w-2 h-2 rounded-full bg-[#C9A84C]" />
            </div>
            <div className="text-sm font-['Space_Grotesk'] text-[#F0F2FF] tracking-wider">
              15:42 AST
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-10">
          
          <div className="mb-8">
            <h1 className="text-2xl font-['Space_Grotesk'] text-[#F0F2FF] tracking-tight">المركز المالي</h1>
            <p className="text-[#6B7280] text-sm mt-1">نظرة عامة على أداء المحفظة الاستثمارية والحسابات</p>
          </div>

          {/* KPIs */}
          <div className="grid grid-cols-4 gap-6 mb-8">
            {KPI_DATA.map((kpi, idx) => (
              <div 
                key={idx}
                className="p-6 relative rounded-sm"
                style={{
                  backgroundColor: "rgba(255,255,255,0.035)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  borderTop: "1px solid rgba(255,255,255,0.12)"
                }}
              >
                <div className="text-[10px] uppercase tracking-[0.2em] text-[#6B7280] mb-3">
                  {kpi.label}
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="font-['Space_Grotesk'] font-light text-4xl text-[#C9A84C]">
                    {kpi.value}
                  </span>
                  <span className="text-sm text-[#6B7280]">
                    {kpi.unit}
                  </span>
                </div>
                <div className="mt-4 text-xs text-[#6B7280] opacity-60">
                  مقارنة بالشهر الماضي
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-6 h-[400px]">
            {/* Chart */}
            <div 
              className="col-span-2 p-8 rounded-sm flex flex-col"
              style={{
                backgroundColor: "rgba(255,255,255,0.035)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderTop: "1px solid rgba(255,255,255,0.12)"
              }}
            >
              <div className="text-[10px] uppercase tracking-[0.2em] text-[#6B7280] mb-8">
                نمو الثروة
              </div>
              <div className="flex-1 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={CHART_DATA}>
                    <defs>
                      <linearGradient id="obsidian-wealth-grad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#C9A84C" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#C9A84C" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis 
                      dataKey="name" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: "#6B7280", fontSize: 12, fontFamily: 'sans-serif' }}
                      dy={10}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: "#080810", 
                        border: "1px solid rgba(255,255,255,0.1)",
                        color: "#F0F2FF",
                        borderRadius: "2px",
                        fontSize: "12px",
                        fontFamily: 'Space Grotesk'
                      }}
                      itemStyle={{ color: "#C9A84C" }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="value" 
                      stroke="#C9A84C" 
                      strokeWidth={2}
                      fillOpacity={1} 
                      fill="url(#obsidian-wealth-grad)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Transactions */}
            <div 
              className="col-span-1 p-8 rounded-sm flex flex-col"
              style={{
                backgroundColor: "rgba(255,255,255,0.035)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderTop: "1px solid rgba(255,255,255,0.12)"
              }}
            >
              <div className="text-[10px] uppercase tracking-[0.2em] text-[#6B7280] mb-6">
                آخر المعاملات
              </div>
              <div className="flex flex-col flex-1">
                {TRANSACTIONS.map((tx, idx) => (
                  <div 
                    key={idx} 
                    className="flex items-center justify-between py-4"
                    style={{ borderBottom: idx !== TRANSACTIONS.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none" }}
                  >
                    <div className="flex flex-col">
                      <span className="text-[#F0F2FF] text-sm">{tx.name}</span>
                      <span className="text-[#6B7280] text-xs mt-1">{tx.date}</span>
                    </div>
                    <div 
                      className={`font-['Space_Grotesk'] text-sm tracking-wide ${
                        tx.type === "income" ? "text-[#C9A84C]" : "text-[#8B8FA8]"
                      }`}
                    >
                      {tx.amount}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}
