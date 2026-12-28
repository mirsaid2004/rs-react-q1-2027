# Decision log — Mini-shop (Task 3)

## 2026-12-24 — Choosing the app's views

- **Did:** Planned the views. No code written yet.
- **Options considered:** Second view as a cart page, product details page or About page, or only a main page (with 404 and error boundary). Criteria: proving the cart summary persists across navigation, extra work and tests per view. Reading: `docs/TASK.md`, `docs/router.md`.
- **Decision & justification:** Main page plus an About page — "just for sample, to be able to write test" (of the cart persisting across navigation).
- **Concepts explained:** Cart summary vs page; store, slice and selector; partial updates; error boundary vs request error state.
- **TODO:** Choose how to switch views (React Router, TanStack Router or none). State library still not chosen.

## 2026-12-24 — State library: postponed until after the static UI

- **Did:** Nothing implemented. The student will build the UI first.
- **Options considered:** Redux Toolkit or Zustand. Criteria: setup code, selective subscriptions, update model, persistence, resetting between tests, Task 4 pairing. Reading: `docs/state-management.md`.
- **Decision & justification:** Deferred by student — revisit after the UI part, before any cart logic.
- **Concepts explained:** None new.
- **TODO:** Choose the state library and the view switching method.

## 2026-12-28 — Light/dark theme (written by the student)

- **Did:** The student implemented a `ThemeProvider` (React Context), a `useThemeContext` hook and a header toggle. Theme starts as `system` unless light/dark is stored, is set as `data-theme` on `<html>` in a `useEffect`, and is saved to `localStorage`. Colors stay in Sass variables.
- **Options considered:** Context is what `docs/TASK.md` requires for the theme. For colors: Sass variables with `[data-theme]` overrides vs CSS custom properties.
- **Decision & justification:** Chose React Context, following the system preference and saving to `localStorage`. Own-words reason not given yet — asked. The same applies to using React Router.
- **Concepts explained:** Sass variable scope; build-time Sass variables vs CSS custom properties; router context in tests.
- **TODO:** System preference is not detected yet; the resolved theme overwrites `system` in storage; `App.test.tsx` fails (no `ThemeProvider` or router); theme tests not written; rationale for Context vs store (Feature 6).

## 2026-12-28 — App smoke test fixed (written by the student)

- **Did:** The student wrapped `App` in `MemoryRouter` and `ThemeProvider` and stubbed `matchMedia` with `vi.stubGlobal` in `App.test.tsx`. The test passes (1 of 1).
- **Options considered:** `MemoryRouter` vs `createMemoryRouter`; `matchMedia` stub in the test file vs `vitest.setup.ts`. Reading: Vitest "mocking globals".
- **Decision & justification:** Used `MemoryRouter` and a stub in the test file. Own-words reason not given.
- **Concepts explained:** jsdom lacks `matchMedia`; stubbing globals; components need their providers in tests.
- **TODO:** System preference detection and `system` being overwritten in storage are still open; theme tests not written.

## 2026-12-28 — Media query typo fixed (by the assistant, on request)

- **Did:** Corrected `prefers-color-schema` to `prefers-color-scheme` in `theme-context.tsx`. The student asked for this and the saving fix; the saving behaviour was left unchanged until the student chooses how it should work.
- **Options considered:** When to save the theme: only on a user's choice (in `changeTheme`) vs in the effect, skipping or storing `system`. Criteria: what a reload should return, and whether OS changes are still followed.
- **Decision & justification:** Deferred by student — asked when the theme should be saved; no answer yet.
- **Concepts explained:** Applying a theme vs saving the user's preference.
- **TODO:** `system` is still overwritten in `localStorage`.
