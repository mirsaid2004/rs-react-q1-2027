import { Navigate, Outlet } from 'react-router';
import Header from './components/Header';
import { paths } from './helper/route-paths';

/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Character Catalog here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */
export function App() {
  return (
    <main>
      <Header />
      <Outlet />
      <Navigate to={paths.characters + '?page=1'} replace />
    </main>
  );
}
