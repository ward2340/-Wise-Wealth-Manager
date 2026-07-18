import { Link, useLocation } from "wouter";
import {
  LayoutDashboard,
  ArrowRightLeft,
  Target,
  Wallet,
  Trophy,
  TrendingUp,
  Bot,
  PieChart,
  LogOut,
  Bell,
  Menu
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useState } from "react";

const navigation = [
  { name: "لوحة التحكم", href: "/", icon: LayoutDashboard },
  { name: "المعاملات", href: "/transactions", icon: ArrowRightLeft },
  { name: "الأهداف المالية", href: "/goals", icon: Target },
  { name: "الميزانية", href: "/budget", icon: Wallet },
  { name: "التحديات", href: "/challenges", icon: Trophy },
  { name: "المحاكاة الاستثمارية", href: "/investments", icon: TrendingUp },
  { name: "المساعد الذكي", href: "/ai-assistant", icon: Bot },
  { name: "التحليلات", href: "/analytics", icon: PieChart },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const NavLinks = () => (
    <>
      {navigation.map((item) => {
        const isActive = location === item.href;
        return (
          <Link
            key={item.name}
            href={item.href}
            onClick={() => setIsMobileMenuOpen(false)}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
              isActive
                ? "bg-primary text-primary-foreground font-bold shadow-md shadow-primary/20"
                : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground font-medium"
            }`}
          >
            <item.icon className={`w-5 h-5 ${isActive ? "text-primary-foreground" : ""}`} />
            <span>{item.name}</span>
          </Link>
        );
      })}
    </>
  );

  return (
    <div className="flex min-h-screen bg-background text-foreground font-sans">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-72 flex-col bg-sidebar border-l border-sidebar-border shadow-2xl z-10">
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/30">
            <span className="text-xl font-black text-white">و</span>
          </div>
          <span className="text-2xl font-black text-sidebar-foreground tracking-tight">وعي</span>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          <NavLinks />
        </nav>

        <div className="p-4 border-t border-sidebar-border">
          <button className="flex items-center gap-3 px-4 py-3 rounded-xl w-full text-sidebar-foreground/70 hover:bg-destructive/10 hover:text-destructive transition-colors font-medium">
            <LogOut className="w-5 h-5" />
            <span>تسجيل الخروج</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="h-20 bg-background/80 backdrop-blur-xl border-b border-border flex items-center justify-between px-6 sticky top-0 z-20">
          <div className="flex items-center md:hidden gap-4">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72 bg-sidebar border-none p-0 flex flex-col">
                <div className="p-6 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                    <span className="text-xl font-black text-white">و</span>
                  </div>
                  <span className="text-2xl font-black text-sidebar-foreground">وعي</span>
                </div>
                <nav className="flex-1 px-4 space-y-2 overflow-y-auto">
                  <NavLinks />
                </nav>
              </SheetContent>
            </Sheet>
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-lg font-black text-white">و</span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-2">
            <h1 className="text-xl font-bold">
              {navigation.find((n) => n.href === location)?.name || "وعي"}
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <Button variant="outline" size="icon" className="rounded-full relative border-border/50 bg-background hover:bg-accent hover:text-accent-foreground">
              <Bell className="w-5 h-5 text-muted-foreground" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full border-2 border-background"></span>
            </Button>
            <div className="flex items-center gap-3 pl-2 border-l border-border">
              <div className="text-left hidden sm:block">
                <p className="text-sm font-bold text-foreground">أحمد محمد</p>
                <p className="text-xs text-muted-foreground">حساب مميز</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white font-bold shadow-md">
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
