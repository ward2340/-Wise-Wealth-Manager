import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import { Layout } from '@/components/layout';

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

const queryClient = new QueryClient();

function Router() {
  return (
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
        <Route component={NotFound} />
      </Switch>
    </Layout>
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
