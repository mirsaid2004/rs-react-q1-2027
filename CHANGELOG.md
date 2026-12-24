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
