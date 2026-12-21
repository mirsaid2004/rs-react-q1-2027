import { Outlet, useLocation, useNavigate } from 'react-router';
import Header from './components/Header';
import { paths } from './helper/route-paths';
import { useEffect } from 'react';

/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Character Catalog here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */
export function App() {
  const location = useLocation();
  const navigate = useNavigate();

  const isHomepage = location.pathname === '/';

  useEffect(() => {
    if (isHomepage) navigate(paths.characters + '?page=1', { replace: true });
  }, [navigate, isHomepage]);

  return (
    <main>
      <Header />
      <Outlet />
    </main>
  );
}
