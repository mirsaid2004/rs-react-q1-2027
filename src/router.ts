import { createBrowserRouter, type RouteObject } from 'react-router';
import { App } from './App';
import Characters from './pages/characters';
import About from './pages/about';
import Detail from './pages/detail';

const routes: RouteObject[] = [
  {
    path: '/',
    Component: App,
    children: [
      {
        path: '/characters',
        Component: Characters,
        children: [{ path: ':id', Component: Detail }],
      },
      { path: '/about', Component: About },
    ],
  },
];

export const router = createBrowserRouter(routes);
