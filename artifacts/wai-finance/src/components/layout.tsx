import { Link, useLocation } from "wouter";
import {
  LayoutDashboard, ArrowRightLeft, Target, Wallet,
  ShieldAlert, Sparkles, Bot, BarChart3,
  Trophy, GraduationCap, TrendingUp,
  FileText, Bell, LogOut, Menu, Search,
  ChevronRight, Building2, Zap, Scale, Shield
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { useLocation as useWouterLocation } from "wouter";

const navSections = [
  {
    label: "الأساسيات",
    items: [
      { name: "المركز", href: "/", icon: LayoutDashboard },
      { name: "المعاملات", href: "/transactions", icon: ArrowRightLeft },
      { name: "الأهداف المالية", href: "/goals", icon: Target },
      { name: "الميزانية", href: "/budget", icon: Wallet },
    ],
  },
  {
    label: "الذكاء الاصطناعي",
    items: [
      { name: "الإنذار المالي", href: "/alert", icon: ShieldAlert },
      { name: "التوأم المالي", href: "/twin", icon: Sparkles },
      { name: "المساعد الذكي", href: "/ai-assistant", icon: Bot },
      { name: "التحليلات", href: "/analytics", icon: BarChart3 },
    ],
  },
  {
    label: "النمو",
    items: [
      { name: "الساحة", href: "/challenges", icon: Trophy },
      { name: "الأكاديمية", href: "/academy", icon: GraduationCap },
      { name: "المحاكي", href: "/investments", icon: TrendingUp },
    ],
  },
  {
    label: "الإسلامية والطوارئ",
    items: [
      { name: "حاسبة الزكاة", href: "/zakat", icon: Scale },
      { name: "صندوق الطوارئ", href: "/emergency-fund", icon: Shield },
    ],
  },
  {
    label: "التقارير",
    items: [
      { name: "التقارير", href: "/reports", icon: FileText },
      { name: "الإشعارات", href: "/notifications", icon: Bell },
    ],
  },
];

function NavLinks({ onClose }: { onClose?: () => void }) {
  const [location] = useWouterLocation();
  return (
    <div className="space-y-6">
      {navSections.map((section) => (
        <div key={section.label}>
          <p className="px-3 mb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-white/25 select-none">
            {section.label}
          </p>
          <div className="space-y-0.5">
            {section.items.map((item) => {
              const isActive = location === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={onClose}
                  className={`
                    flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group relative
                    ${isActive
                      ? "bg-purple-500/15 border border-purple-500/25 text-purple-300"
                      : "text-white/50 hover:text-white/80 hover:bg-white/5 border border-transparent"
                    }
                  `}
                >
                  {isActive && (
                    <span className="absolute right-0 top-1/2 -translate-y-1/2 w-0.5 h-6 bg-purple-400 rounded-l-full" />
                  )}
                  <item.icon className={`w-4 h-4 flex-shrink-0 transition-colors ${isActive ? "text-purple-400" : "text-white/35 group-hover:text-white/60"}`} />
                  <span className="text-sm font-medium">{item.name}</span>
                  {isActive && <ChevronRight className="w-3 h-3 mr-auto text-purple-400/60" />}
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

function SidebarContent({ onClose }: { onClose?: () => void }) {
  return (
    <div className="flex flex-col h-full glass-sidebar">
      {/* Logo */}
      <div className="p-5 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-500 to-emerald-500 flex items-center justify-center shadow-lg animate-pulse-ring">
              <span className="text-base font-black text-white">و</span>
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-[#05091F]" />
          </div>
          <div>
            <span className="text-lg font-black gradient-text tracking-tight">وعي</span>
            <p className="text-[10px] text-white/30 -mt-0.5">Waei Financial Intelligence</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 overflow-y-auto">
        <NavLinks onClose={onClose} />
      </nav>

      {/* Institution CTA */}
      <div className="px-3 pb-3">
        <Link href="/institution-dashboard">
          <div className="glass rounded-xl p-3 cursor-pointer hover:border-purple-500/30 transition-all group">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600/30 to-emerald-600/20 flex items-center justify-center">
                <Building2 className="w-4 h-4 text-purple-400" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-white/80">لوحة المؤسسات</p>
                <p className="text-[10px] text-white/35 truncate">إدارة المؤسسة والفريق</p>
              </div>
              <Zap className="w-3.5 h-3.5 text-purple-400/60 group-hover:text-purple-400 transition-colors" />
            </div>
          </div>
        </Link>
      </div>

      {/* User */}
      <div className="p-3 border-t border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-500 to-emerald-500 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
            أ
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-white/90 truncate">أحمد محمد</p>
            <p className="text-[11px] text-white/35 truncate">حساب مميز</p>
          </div>
          <button
            title="تسجيل الخروج"
            onClick={() => {
              try { localStorage.removeItem("wai-onboarding-complete"); } catch {}
              window.location.href = "/";
            }}
            className="w-7 h-7 flex items-center justify-center rounded-lg text-white/30 hover:text-red-400 hover:bg-red-500/10 transition-all"
          >
            <LogOut className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const currentPageName = navSections
    .flatMap((s) => s.items)
    .find((n) => n.href === location)?.name ?? "وعي";

  return (
    <div className="relative flex min-h-screen overflow-hidden" dir="rtl">
      {/* ── Aurora background orbs ── */}
      <div className="aurora-orb-purple" style={{ top: "-150px", right: "-100px", zIndex: 0 }} />
      <div className="aurora-orb-teal"   style={{ bottom: "50px",  left: "-80px",  zIndex: 0 }} />
      <div className="aurora-orb-emerald" style={{ top: "40%", left: "35%", zIndex: 0 }} />

      {/* Dot grid overlay */}
      <div className="fixed inset-0 dot-grid opacity-40 pointer-events-none" style={{ zIndex: 0 }} />

      {/* ── Desktop Sidebar ── */}
      <aside className="hidden md:flex w-64 flex-col flex-shrink-0 relative z-20" style={{ borderLeft: "1px solid rgba(255,255,255,0.05)" }}>
        <div className="fixed top-0 right-0 w-64 h-full glass-sidebar flex flex-col" style={{ zIndex: 20 }}>
          <SidebarContent />
        </div>
      </aside>

      {/* ── Main content area ── */}
      <main className="flex-1 flex flex-col min-w-0 relative z-10">

        {/* Header */}
        <header className="sticky top-0 z-30 h-16 flex items-center justify-between px-4 md:px-6"
          style={{ background: "rgba(5,9,31,0.8)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>

          {/* Left: mobile menu + page title */}
          <div className="flex items-center gap-3">
            {/* Mobile menu */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden text-white/60 hover:text-white hover:bg-white/8 rounded-xl">
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-64 p-0 border-none bg-transparent">
                <SidebarContent onClose={() => setMobileOpen(false)} />
              </SheetContent>
            </Sheet>

            {/* Mobile logo */}
            <div className="md:hidden w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-emerald-500 flex items-center justify-center">
              <span className="text-sm font-black text-white">و</span>
            </div>

            {/* Page title */}
            <div className="hidden md:block">
              <h1 className="text-base font-bold text-white/90">{currentPageName}</h1>
            </div>
          </div>

          {/* Center: search */}
          <div className="hidden md:flex flex-1 max-w-xs mx-6">
            <div className="relative w-full">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/30" />
              <Input
                placeholder="بحث..."
                className="w-full pr-9 h-9 text-sm bg-white/5 border-white/10 text-white/70 placeholder:text-white/25 rounded-xl focus:border-purple-500/40 focus:bg-white/8"
              />
            </div>
          </div>

          {/* Right: notifications + user */}
          <div className="flex items-center gap-2">
            <Link href="/notifications">
              <button className="relative w-9 h-9 flex items-center justify-center rounded-xl text-white/50 hover:text-white/80 hover:bg-white/8 transition-all">
                <Bell className="w-4.5 h-4.5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-purple-400 rounded-full border border-[#05091F]" />
              </button>
            </Link>

            <div className="hidden sm:flex items-center gap-2.5 pr-2 mr-2 border-r border-white/8">
              <div className="text-right">
                <p className="text-sm font-semibold text-white/90 leading-tight">أحمد محمد</p>
                <p className="text-[11px] text-purple-400/80 leading-tight">حساب مميز</p>
              </div>
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-500 to-emerald-500 flex items-center justify-center text-white font-bold text-sm">
                أ
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <div className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
