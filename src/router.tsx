import { createBrowserRouter, type RouteObject } from 'react-router';
import { App } from './App';
import Characters from './pages/characters';
import About from './pages/about';
import Detail from './pages/detail';
import { paths } from './helper/route-paths';
import ErrorBoundary from './components/ErrorBoundary';
import NotFound from './pages/NotFound';

const routes: RouteObject[] = [
  {
    path: paths.main,
    Component: App,
    children: [
      {
        path: paths.characters,
        Component: Characters,
        children: [{ path: paths.characterDetail, Component: Detail }],
      },
      { path: paths.about, Component: About },
      { path: paths.notFound, Component: NotFound },
    ],
    errorElement: <ErrorBoundary />,
  },
];

export const router = createBrowserRouter(routes);
