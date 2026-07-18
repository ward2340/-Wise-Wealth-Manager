import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import { Layout } from '@/components/layout';
import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';

// Pages
import Dashboard from '@/pages/dashboard';
import Transactions from '@/pages/transactions';
import Goals from '@/pages/goals';
import Budget from '@/pages/budget';
import Challenges from '@/pages/challenges';
import Investments from '@/pages/investments';
import AiAssistant from '@/pages/ai-assistant';
import Analytics from '@/pages/analytics';
import NotFound from '@/pages/not-found';

// New Pages
import AlertPage from '@/pages/alert';
import TwinPage from '@/pages/twin';
import ArenaPage from '@/pages/arena';
import AcademyPage from '@/pages/academy';
import OnboardingPage from '@/pages/onboarding';
import InstitutionRegisterPage from '@/pages/institution-register';
import InstitutionDashboardPage from '@/pages/institution-dashboard';

const queryClient = new QueryClient();

function Router() {
  const [location, setLocation] = useLocation();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    try {
      const isOnboardingComplete = localStorage.getItem("wai-onboarding-complete");
      const isInstitutionComplete = localStorage.getItem("wai-institution-complete");
      
      if (!isOnboardingComplete && !isInstitutionComplete) {
        if (location !== "/onboarding" && location !== "/institution-register") {
          setLocation("/onboarding");
        }
      }
    } catch (e) {
      console.error(e);
    }
    setIsReady(true);
  }, [location, setLocation]);

  if (!isReady) return null;

  return (
    <Switch>
      <Route path="/onboarding" component={OnboardingPage} />
      <Route path="/institution-register" component={InstitutionRegisterPage} />
      <Route path="/institution-dashboard" component={InstitutionDashboardPage} />
      
      <Route path="/(.*)">
        <Layout>
          <Switch>
            <Route path="/" component={Dashboard} />
            <Route path="/transactions" component={Transactions} />
            <Route path="/goals" component={Goals} />
            <Route path="/budget" component={Budget} />
            <Route path="/challenges" component={Challenges} />
            <Route path="/investments" component={Investments} />
            <Route path="/ai-assistant" component={AiAssistant} />
            <Route path="/analytics" component={Analytics} />
            <Route path="/alert" component={AlertPage} />
            <Route path="/twin" component={TwinPage} />
            <Route path="/arena" component={ArenaPage} />
            <Route path="/academy" component={AcademyPage} />
            <Route component={NotFound} />
          </Switch>
        </Layout>
      </Route>
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
