import { createBrowserRouter, type RouteObject } from 'react-router';
import { App } from './App';
import About from './pages/about';
import { Paths } from './helper/paths';
import ErrorBoundary from './components/ErrorBoundary';
import NotFound from './pages/NotFound';
import Products from './pages/products';

const routes: RouteObject[] = [
  {
    path: Paths.main,
    Component: App,
    children: [
      {
        index: true,
        Component: Products,
      },
      { path: Paths.about, Component: About },
      { path: Paths.notFound, Component: NotFound },
    ],
    errorElement: <ErrorBoundary />,
  },
];

export const router = createBrowserRouter(routes);
