import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Route, Switch, Router as WouterRouter, useLocation } from 'wouter';
import { Layout } from '@/components/layout';
import { useEffect, useState } from 'react';
import AuthGate from '@/components/AuthGate';

// ── Individual pages ──
import Dashboard       from '@/pages/dashboard';
import Transactions    from '@/pages/transactions';
import Goals           from '@/pages/goals';
import Budget          from '@/pages/budget';
import Analytics       from '@/pages/analytics';
import AiAssistant     from '@/pages/ai-assistant';
import Investments     from '@/pages/investments';
import Challenges      from '@/pages/challenges';
import Alert           from '@/pages/alert';
import Twin            from '@/pages/twin';
import Academy         from '@/pages/academy';
import Reports         from '@/pages/reports';
import Notifications   from '@/pages/notifications';
import Zakat           from '@/pages/zakat';
import EmergencyFund   from '@/pages/emergency-fund';

// ── Institution pages ──
import InstitutionDashboard from '@/pages/institution-dashboard';
import InstitutionUsers     from '@/pages/institution-users';
import InstitutionBilling   from '@/pages/institution-billing';
import InstitutionReports   from '@/pages/institution-reports';
import InstitutionSettings  from '@/pages/institution-settings';

// ── Auth / onboarding ──
import Onboarding           from '@/pages/onboarding';
import InstitutionRegister  from '@/pages/institution-register';
import NotFound             from '@/pages/not-found';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 30_000, retry: 1 },
  },
});

// Institution routes — use a minimal layout without the individual sidebar
function InstitutionLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen overflow-hidden" dir="rtl">
      <div className="aurora-orb-purple" style={{ top: "-150px", right: "-100px", zIndex: 0 }} />
      <div className="aurora-orb-teal"   style={{ bottom: "50px",  left: "-80px",  zIndex: 0 }} />
      <div className="fixed inset-0 dot-grid opacity-40 pointer-events-none" style={{ zIndex: 0 }} />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

function AppRouter() {
  const [location, navigate] = useLocation();
  const [ready, setReady] = useState(false);
  const [onboarded, setOnboarded] = useState(false);

  useEffect(() => {
    try {
      const done = localStorage.getItem('wai-onboarding-complete') === 'true';
      setOnboarded(done);
    } catch {
      setOnboarded(false);
    }
    setReady(true);
  }, []);

  if (!ready) {
    return (
      <div className="min-h-screen flex items-center justify-center" dir="rtl">
        <div className="aurora-orb-purple" style={{ top: "-150px", right: "-150px" }} />
        <div className="aurora-orb-teal"   style={{ bottom: "-100px", left: "-100px" }} />
        <div className="text-center animate-fade-up">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-emerald-500 flex items-center justify-center mx-auto mb-4 animate-pulse-ring shadow-2xl">
            <span className="text-2xl font-black text-white">و</span>
          </div>
          <p className="gradient-text text-lg font-bold">جارٍ التحميل...</p>
        </div>
      </div>
    );
  }

  // Auth wall — skip for institution/onboarding routes
  const publicRoutes = ['/onboarding', '/institution-register'];
  const isPublic = publicRoutes.some((r) => location.startsWith(r));

  if (!onboarded && !isPublic) {
    return <Onboarding onComplete={() => { setOnboarded(true); navigate('/'); }} />;
  }

  return (
    <Switch>
      {/* ── Public / Auth ── */}
      <Route path="/onboarding">
        <Onboarding onComplete={() => { setOnboarded(true); navigate('/'); }} />
      </Route>
      <Route path="/institution-register" component={InstitutionRegister} />

      {/* ── Institution platform ── */}
      <Route path="/institution-dashboard">
        <InstitutionLayout><InstitutionDashboard /></InstitutionLayout>
      </Route>
      <Route path="/institution-users">
        <InstitutionLayout><InstitutionUsers /></InstitutionLayout>
      </Route>
      <Route path="/institution-billing">
        <InstitutionLayout><InstitutionBilling /></InstitutionLayout>
      </Route>
      <Route path="/institution-reports">
        <InstitutionLayout><InstitutionReports /></InstitutionLayout>
      </Route>
      <Route path="/institution-settings">
        <InstitutionLayout><InstitutionSettings /></InstitutionLayout>
      </Route>

      {/* ── Individual platform ── */}
      <Route path="/">
        <Layout><Dashboard /></Layout>
      </Route>
      <Route path="/transactions">
        <Layout><Transactions /></Layout>
      </Route>
      <Route path="/goals">
        <Layout><Goals /></Layout>
      </Route>
      <Route path="/budget">
        <Layout><Budget /></Layout>
      </Route>
      <Route path="/analytics">
        <Layout><Analytics /></Layout>
      </Route>
      <Route path="/ai-assistant">
        <Layout><AiAssistant /></Layout>
      </Route>
      <Route path="/investments">
        <Layout><Investments /></Layout>
      </Route>
      <Route path="/challenges">
        <Layout><Challenges /></Layout>
      </Route>
      <Route path="/alert">
        <Layout><Alert /></Layout>
      </Route>
      <Route path="/twin">
        <Layout><Twin /></Layout>
      </Route>
      <Route path="/academy">
        <Layout><Academy /></Layout>
      </Route>
      <Route path="/reports">
        <Layout><Reports /></Layout>
      </Route>
      <Route path="/notifications">
        <Layout><Notifications /></Layout>
      </Route>
      <Route path="/zakat">
        <Layout><Zakat /></Layout>
      </Route>
      <Route path="/emergency-fund">
        <Layout><EmergencyFund /></Layout>
      </Route>

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <AuthGate>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
            <AppRouter />
          </WouterRouter>
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    </AuthGate>
  );
}

export default App;
