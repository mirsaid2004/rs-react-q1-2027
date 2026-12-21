# Decision log — Character Catalog (Task 2)

## 2026-12-15 — Understanding the task and the 404 / deployment requirement

- **Did:** No code by the assistant. Clarified Feature 7 (404 must work on localhost for cross-check) versus Technical Requirement 5 (deploy + SPA fallback). Drew a screen map: shared layout with Outlet, List page (search, item list, pagination, detail panel via second Outlet), About, 404.
- **Options considered:** Hosts GitHub Pages / Netlify / Vercel. For Netlify, fallback via `_redirects` in the publish dir vs `[[redirects]]` in `netlify.toml` (criteria: where config lives, which Vite files reach `dist/`, rewrite 200 vs redirect 301; reading: Netlify "Redirects and rewrites", Vite "Static Asset Handling").
- **Decision & justification:** Host: student chose Netlify — Declined by student: no reason given yet; justification still owed. Fallback mechanism: Unresolved (not student's call) — not yet chosen.
- **Concepts explained:** why a static host's own 404 appears without the fallback; why the SPA fallback makes the router's catch-all route reachable.
- **TODO:** choose the fallback mechanism; add it; verify a direct visit to `/does-not-exist` and a reload on a nested URL on the deployed site.

## 2026-12-15 — Router choice, mode and route tree

- **Did:** Student built the route tree in `src/router.tsx` (`createBrowserRouter`, data mode): `App` layout → `/characters` (with child `:id`) and `/about`, paths centralised in `src/helper/route-paths.ts`, `errorElement` on the root route. Assistant reviewed it; no feature code written by the assistant.
- **Options considered:** React Router vs TanStack Router; data vs declarative mode (criteria: API, loading/error handling location, testability; reading `docs/router.md`). Index vs parent route for the main page (an index route cannot have children).
- **Decision & justification:** React Router, data mode — Declined by student: choice is evident from the code but no justification stated; justification still owed.
- **Concepts explained:** `Outlet` and nested routes; index routes are leaf routes; loaders block rendering until they finish; `fetch` does not throw on 404/500; route-level error element via `useRouteError`; `useNavigation` for pending UI and why it must live in an already-mounted parent; `lazy` returns route properties, not a module.
- **TODO:** render `<Outlet />` correctly for the detail; add the `*` 404 route (`NotFound.tsx` exists, `paths.notFound` defined, not yet in the tree); decide what `/` shows; wire loaders if staying in data mode.

## 2026-12-15 — URL schema, URL as source of truth

- **Did:** Student's list links keep the current query string when opening a detail (`search: location.search`) and the detail is a path segment (`/characters/:id`).
- **Options considered:** query params vs path segments for page/search/selection; reading state straight from `useSearchParams` vs copying it into `useState` (initialiser vs `useEffect` sync). Criteria: shareable links, back/forward, visible state always matching the URL, number of copies of state. Reading: `docs/router.md` (`useSearchParams`, `useParams`), React docs "You Might Not Need an Effect".
- **Decision & justification:** URL schema — Declined by student: path segment for detail and query params for the rest are in the code, no justification stated yet. State-vs-URL (page param) — Unresolved (not student's call): question asked, no answer yet.
- **Concepts explained:** `useSearchParams` reads synchronously; `<Link to>` replaces the whole query string; `setSearchParams` replaces all params unless the functional form is used.
- **TODO:** keep `?page=1` in the URL even by default; reset page to 1 when search changes; decide how closing a detail treats `page`/`search`.

## 2026-12-15 — Error handling and layout/styling

- **Did:** Student added `ErrorBoundary.tsx` and an `errorElement` on the root route. Student liked the CSS `:has(.detail)` approach for a two-column layout; assistant diagnosed why it did not apply (`<Outlet />` is a sibling of `.characters__content`, not inside it).
- **Options considered:** error boundary class vs library wrapper vs router error element vs plain fetch-error state (criteria: class-component rule, which errors are caught, extra dependency). Layout: flex, class toggled from `useParams`, or `:has()`.
- **Decision & justification:** Error handling — Unresolved (not student's call): approach not yet chosen; check that no class component is used. Layout — student chose `:has()`; justification: they liked it, no further reason recorded.
- **Concepts explained:** error boundaries catch render errors, not failed fetches; `align-items` stretch vs `flex-grow`; `aspect-ratio` overridden by stretch; `text-decoration` must be set on the `<a>` itself; `<img>` needs `alt`, `width`/`height`, lazy loading; `Image.tsx` renders the text "undefined" as a class when no `className` is passed.
- **TODO:** fix `Image.tsx` className default; confirm `ErrorBoundary.tsx` contains no class component.

## 2026-12-15 — Testing strategy and E2E scope

- **Did:** Not reached.
- **Options considered:** none presented yet.
- **Decision & justification:** Unresolved (not student's call) — not reached this session.
- **Concepts explained:** none.
- **TODO:** decide unit vs E2E split and the Playwright journeys (paginate, open/close detail, search, 404).

## 2026-12-21 — Search/pagination params and stale-request race in the data hooks

- **Did:** Student fixed `setSearchParams` handling in the header and pagination (functional form, `set` + return the previous `URLSearchParams`; the spread of a `URLSearchParams` yields `{}`), and the `?page=1` default in `useCharacters`. Student then added an `abortController.signal.aborted` check after the awaited request and before `setData`/`setFetching(false)` in `useCharacters` and `useDetail`; verified in the browser that fast successive clicks no longer flicker an error card. The search placeholder was changed to "Search character...".
- **Options considered:** where to put the aborted-run check (before vs after the awaits; checking the signal vs inspecting the returned error type). Reading: React docs "Synchronizing with Effects" (fetching data / race conditions), MDN `AbortSignal`.
- **Decision & justification:** Check placed after the awaited request, before the state writes — student's own placement after two attempts with the check above the `await`. Own-words explanation of why the check must follow the await is still owed. Where `?page=1` is set (hook effect vs links vs router redirect), the artificial `sleep(1000)`, and the first-render state (`fetching` starts false, so an Empty state flashes) — Unresolved (not student's call): options and criteria were presented, no choice recorded yet.
- **Concepts explained:** `abort()` cancels the request but not the surrounding async function; effect runs are separate closures sharing one component's state; why an aborted run must not write state; the same cause behind first-visit double runs and StrictMode double effects; an accessibility audit of the characters/detail files (icon-only close link, input name, loading/error announcements, landmarks, focus handling).
- **TODO:** `let page` should be `const` in `useCharacters`; decide the `?page=1` approach, the `sleep` and the first-render state; accessibility fixes; remove leftover weather-app wording in `ErrorBoundary`; `info.next/prev` null typing; 404 route and About page (deferred by student); deploy with SPA fallback; unit and Playwright tests.

## 2026-12-22 — Deploy fixes, 404/About, unit tests and E2E

- **Did:** Student added the 404 catch-all route and the About page (with a link to the RS School React course), moved the `/` → `/characters?page=1` redirect out of an always-rendered `<Navigate>` into `App` (so only `/` redirects), added `netlify.toml` with an SPA rewrite (`/*` → `/index.html`, status 200), and wrote unit tests (Vitest + RTL + MSW; About, Characters, Detail, App — 10 tests, 86.36% statement coverage at the time of the check) and four Playwright specs (paginate, search with no-match error, open/close detail keeping query params, 404). Assistant fixed build tooling at the student's request: `allowBuilds` for `@parcel/watcher` in `pnpm-workspace.yaml` (a placeholder broke Netlify's clean install) and added `@types/node` plus the `node` entry in `tsconfig.json` (so `tsc` passes on `vite.config.ts`). Student fixed the MSW option rename (`onUnhandledRequest` does not exist in msw 3; the option was removed from `vitest.setup.ts`).
- **Options considered:** E2E network strategy — real API vs Playwright's own interception (`page.route`) vs MSW (which in a browser needs a service worker or its Playwright integration). Criteria: determinism, forcing loading/empty/error states, setup cost and app impact on the built app, reuse of existing mocks, speed. Reading: Playwright "Mock APIs" and `webServer`, MSW Playwright integration. Netlify fallback: `_redirects` vs `[[redirects]]` in `netlify.toml`, rewrite 200 vs redirect 301.
- **Decision & justification:** E2E network — student chose Playwright's own mocking (`page.route`) "because the real API is unpredictable, so the outcome can't be known". Netlify fallback — student chose `[[redirects]]` in `netlify.toml` with a 200 rewrite; justification still owed (Declined by student: no reason given so far). E2E structure (single spec with inline selectors plus a mock-data helper in `e2e/fixture.ts`) — Unresolved (not student's call): asked, not yet answered. About link target and where `?page=1` is set (redirect in `App` via an effect) — Unresolved (not student's call): options were presented, choice and reason not yet stated.
- **Concepts explained:** why tests that wait on timers hang under fake timers and how an MSW server must be started in the test setup; difference between asserting on an element and on its text (`toHaveTextContent`); ambiguous queries (`getByText('1')`); URLSearchParams key order; why `vite preview` passing E2E does not prove the host's SPA fallback; pnpm 12 `allowBuilds` replaces the older `onlyBuiltDependencies` and why the build runs `tsc` first.
- **TODO:** rename `e2e/example.spec.ts`; give the close link an accessible name and use a role-based locator for it; tighten the 404 spec (assert the 404 content, not a loose URL regex); stop asserting leftover copy (`Could not Character`, `Detail Outlet`); add a pagination unit test (`CharactersPagination` was at 45% coverage) and E2E checks for the loading indicator and "no item selected on first load"; verify `/characters`, `/characters/3` and `/does-not-exist` on the deployed site and add the live link to the PR description; unresolved: `sleep(1000)`, first-render empty state, accessibility fixes.
