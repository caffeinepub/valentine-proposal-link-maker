import { createRouter, createRoute, createRootRoute, RouterProvider, Outlet } from '@tanstack/react-router';
import CreateProposalPage from './pages/CreateProposalPage';
import ProposalViewPage from './pages/ProposalViewPage';
import ValentineLayout from './components/ValentineLayout';

// Root route with layout
const rootRoute = createRootRoute({
  component: () => (
    <ValentineLayout>
      <Outlet />
    </ValentineLayout>
  ),
});

// Create proposal route (home)
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: CreateProposalPage,
});

// View proposal route
const proposalRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/p/$id',
  component: ProposalViewPage,
});

// Create router
const routeTree = rootRoute.addChildren([indexRoute, proposalRoute]);
const router = createRouter({ routeTree });

// Register router type
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

function App() {
  return <RouterProvider router={router} />;
}

export default App;
