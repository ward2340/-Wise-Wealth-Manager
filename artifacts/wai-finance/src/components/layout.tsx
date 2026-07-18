import { Link, useLocation } from "wouter";
import {
  LayoutDashboard,
  ArrowRightLeft,
  Target,
  Wallet,
  AlertTriangle,
  Sparkles,
  TrendingUp,
  Trophy,
  GraduationCap,
  PieChart,
  Bot,
  LogOut,
  Bell,
  Menu
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useState } from "react";

const navigation = [
  { name: "المركز", href: "/", icon: LayoutDashboard, section: "main" },
  { name: "المعاملات", href: "/transactions", icon: ArrowRightLeft, section: "main" },
  { name: "الأهداف المالية", href: "/goals", icon: Target, section: "main" },
  { name: "الميزانية", href: "/budget", icon: Wallet, section: "main" },
  { name: "الإنذار المالي", href: "/alert", icon: AlertTriangle, section: "ai" },
  { name: "التوأم المالي", href: "/twin", icon: Sparkles, section: "ai" },
  { name: "المحاكي", href: "/investments", icon: TrendingUp, section: "ai" },
  { name: "الساحة", href: "/arena", icon: Trophy, section: "game" },
  { name: "الأكاديمية", href: "/academy", icon: GraduationCap, section: "game" },
  { name: "التحليلات", href: "/analytics", icon: PieChart, section: "insights" },
  { name: "وعي AI", href: "/ai-assistant", icon: Bot, section: "insights" },
];

const sections = [
  { id: "main", label: "الأساسيات" },
  { id: "ai", label: "ذكاء اصطناعي" },
  { id: "game", label: "التحدي" },
  { id: "insights", label: "الرؤى" }
];

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const NavLinks = () => (
    <>
      {sections.map(section => (
        <div key={section.id} className="mb-6">
          <h3 className="px-4 text-xs font-bold text-muted-foreground mb-2 uppercase tracking-wider">
            {section.label}
          </h3>
          <div className="space-y-1">
            {navigation.filter(item => item.section === section.id).map((item) => {
              const isActive = location === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-300 ${
                    isActive
                      ? "bg-primary/20 text-primary font-bold shadow-[inset_0_0_20px_rgba(124,58,237,0.2)] border border-primary/30 glow-purple"
                      : "text-muted-foreground hover:bg-white/5 hover:text-foreground font-medium"
                  }`}
                >
                  <item.icon className={`w-5 h-5 ${isActive ? "text-primary" : ""}`} />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </>
  );

  return (
    <div className="flex min-h-screen bg-[#04030a] text-foreground font-sans dot-grid-bg">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-72 flex-col bg-[#04030a]/80 backdrop-blur-xl border-l border-white/10 z-10">
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/50 flex items-center justify-center glow-purple relative overflow-hidden shrink-0">
            <div className="absolute inset-0 bg-primary/30 animate-pulse"></div>
            <span className="text-xl font-black text-white relative z-10">و</span>
          </div>
          <span className="text-3xl font-black text-white tracking-tight gradient-text-purple">وعي</span>
        </div>

        <nav className="flex-1 px-4 py-2 overflow-y-auto hide-scrollbar">
          <NavLinks />
        </nav>

        <div className="p-4 border-t border-white/10">
          <button className="flex items-center gap-3 px-4 py-3 rounded-xl w-full text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors font-medium">
            <LogOut className="w-5 h-5" />
            <span>تسجيل الخروج</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="h-20 bg-[#04030a]/60 backdrop-blur-xl border-b border-white/10 flex items-center justify-between px-6 sticky top-0 z-20">
          <div className="flex items-center md:hidden gap-4">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden text-white">
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72 bg-[#04030a] border-white/10 p-0 flex flex-col dot-grid-bg">
                <div className="p-6 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/50 flex items-center justify-center glow-purple relative overflow-hidden shrink-0">
                    <div className="absolute inset-0 bg-primary/30 animate-pulse"></div>
                    <span className="text-xl font-black text-white relative z-10">و</span>
                  </div>
                  <span className="text-3xl font-black text-white tracking-tight gradient-text-purple">وعي</span>
                </div>
                <nav className="flex-1 px-4 space-y-2 overflow-y-auto">
                  <NavLinks />
                </nav>
              </SheetContent>
            </Sheet>
          </div>

          <div className="hidden md:flex items-center gap-2">
            <h1 className="text-2xl font-bold gradient-text-purple">
              {navigation.find((n) => n.href === location)?.name || "المركز"}
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <Button variant="outline" size="icon" className="rounded-full relative border-white/10 bg-white/5 hover:bg-white/10 text-white">
              <Bell className="w-5 h-5 text-muted-foreground" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full glow-purple"></span>
            </Button>
            <div className="flex items-center gap-3 pl-2 border-l border-white/10">
              <div className="text-left hidden sm:block">
                <p className="text-sm font-bold text-white">أحمد محمد</p>
                <p className="text-xs text-primary font-medium">حساب مميز</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white font-bold shadow-lg glow-purple border border-white/20 shrink-0">
                أ
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-auto p-4 md:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
