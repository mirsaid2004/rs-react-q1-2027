# Decision log — Mini-shop (Task 3)

## Context-vs-store rationale

- Context-api: Well context api is used for theme light/dark mode. Context api is really goood for maintaining low volume data with minimal state actions. Currently theme context hook is being used on header only. So when theme gets updated, only theme toggle components gets rerendered cause the context hook is being used only there.
- Store (Zustand): for store i chose zustand, cause it is minimal, low boilerplate code is written and easier to implement rightaway (using middleware functions also really easy). So using store dependecies like zustand, rtk, and others facilitate to write complex store with so many action functions.
- Difference: Context-api is one directional, it gets wrapped to top parent component and data flows to down children components. However, in store the data is seperate from components tree, it is like one global store out of react tree. When it comes to usage, whereever we call and use context that component gets rerendered when the context data gets changed. On other hand, the store packages are able to make partial updates, and we can minimize the rerenders and keep updated the important part itself.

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

## 2026-12-28 — State library chosen: Zustand

- **Did:** Chose the library; nothing implemented yet.
- **Options considered:** Redux Toolkit or Zustand. Criteria: setup code, selective subscriptions, update model, persistence, resetting between tests, Task 4 pairing. Reading: `docs/state-management.md`.
- **Decision & justification:** Zustand — "it is simpler to use with slices, I won't be implementing RTK boilerplate codes and it has some strict code design to follow. However on Zustand everything is clear and simple."
- **Concepts explained:** Zustand pairs with TanStack Query in Task 4.
- **TODO:** Choose the store shape and the persistence approach.

## 2026-12-28 — Cart store (written by the student)

- **Did:** The student installed Zustand and wrote `src/store/cart.ts`: items hold a product copy plus `count` and `overallPrice`, with add, remove, increment, decrement and `getProduct`, persisted to `localStorage` with `persist`. Reviewed; not yet connected to the UI.
- **Options considered:** Product copy vs id and quantity; stored vs calculated totals; `persist` middleware vs a custom hook. Reading: `docs/state-management.md`.
- **Decision & justification:** Chose a product copy with stored `overallPrice`, and `persist` middleware. Own-words reason not given yet — asked.
- **Concepts explained:** Derived data; selectors and why a stable function does not trigger re-renders.
- **TODO:** Decrement goes below 1; adding twice duplicates an item; `getProduct` is unsafe to render from; cart totals not built; theme saving still open.

## 2026-12-28 — Cart store fixes (written by the student)

- **Did:** The student made decrement remove an item at quantity 1 and made `addProduct` ignore duplicates. Type check and the existing test pass; the fixes have no store tests yet.
- **Options considered:** None new.
- **Decision & justification:** Unresolved (not student's call) — no new decision in this step; the reasons for the store shape and `persist` are still owed.
- **Concepts explained:** Type casts vs types that TypeScript can check.
- **TODO:** Remove the cast in `decrement`; `getProduct` subscription issue; cart totals; store tests.

## 2026-12-28 — Removed the type cast (written by the student)

- **Did:** The student replaced the cast in `decrement` with `.filter((elem) => elem !== null)`. Type check and the existing test pass.
- **Options considered:** Type guard in `.filter()`, `flatMap`, or separating remove from update.
- **Decision & justification:** Fixed with a condition in `.filter()` so TypeScript can infer the type; no separate reason given.
- **Concepts explained:** `filter(Boolean)` does not narrow types; an explicit condition does.
- **TODO:** Selectors (`getProduct`, totals), store tests, reasons for the store shape and `persist`.

## 2026-12-28 — Review of the app (testing excluded)

- **Did:** The student connected the store to the product cards and cart. The assistant reviewed the code, ran build, lint, format and coverage, and tried the built app in a browser. No app code changed.
- **Options considered:** None.
- **Decision & justification:** Unresolved (not student's call) — review only. Own-words reasons still owed for Context, React Router, the store shape and `persist`.
- **Concepts explained:** Selecting only the value a component renders; counting cart lines vs units.
- **TODO:** Cart remove (×) button does nothing; product card re-renders on quantity changes; `system` theme lost after first visit; page overflows on mobile; Context-vs-store rationale missing; leftover text from another project; no deploy link seen; store, component, theme and E2E tests (coverage 55% statements).

## 2026-12-28 — Cart remove button and theme saving

- **Did:** The student wired up the cart remove button. Theme code left as is.
- **Options considered:** Saving the theme only on a user's choice vs saving the resolved theme in the effect.
- **Decision & justification:** Keep saving the resolved theme: `system` is intentionally not stored — "it is necessary to catch it on early visit and that's it".
- **Concepts explained:** With this design, later OS theme changes are not followed after a reload.
- **TODO:** Context-vs-store rationale; product card re-renders; mobile layout; tests.

## 2026-12-29 — Aria labels and Context-vs-store rationale (written by the student)

- **Did:** The student added `aria-label`s to the cart remove, decrement and increment buttons and wrote the rationale in `README.md`. The product card selector on disk is unchanged.
- **Options considered:** Selecting the whole cart item vs only whether it is in the cart. Mobile layout: not listed in `docs/TASK.md`.
- **Decision & justification:** Theme in Context because only the header toggle reads it; cart in Zustand for partial updates and little boilerplate (full text in `README.md`). Mobile layout skipped — "not important".
- **Concepts explained:** A selector's return value decides when a component re-renders.
- **TODO:** Product card selector; tests; deploy.

## 2026-12-29 — Product card selector (written by the student)

- **Did:** The student changed the card selector to use `.some()`, so it returns only whether the product is in the cart. Type check and the existing test pass.
- **Options considered:** Selecting the whole cart item vs a yes/no value.
- **Decision & justification:** Select the yes/no value — "to keep only existence, not getting the product itself".
- **Concepts explained:** Derived values are recalculated after reload; selector results decide re-renders.
- **TODO:** `useShallow` is still around a boolean; tests; deploy.

## 2026-12-29 — Card selector retested

- **Did:** The student removed `useShallow`. In the built app: add, increment, reload and cart remove all showed the correct card button text.
- **Options considered:** None new.
- **Decision & justification:** Unresolved (not student's call) — verification only.
- **Concepts explained:** None new.
- **TODO:** Store, component, theme and E2E tests; deploy.

## 2026-12-29 — Cart item count shows total quantity (written by the student)

- **Did:** The student changed the cart badge to show the total quantity. Type check, the existing test and the format check pass.
- **Options considered:** Counting different products vs total units.
- **Decision & justification:** Count total quantity; no reason given.
- **Concepts explained:** None new.
- **TODO:** Store, component, theme and E2E tests; lint warnings; deploy.

## 2026-12-29 — Review: cart total is wrong

- **Did:** Found by reading `Cart.tsx`: the total is summed in cents and then passed to `formatPrice`, which expects dollars. No code changed by the assistant.
- **Options considered:** None.
- **Decision & justification:** Unresolved (not student's call) — bug report, no decision yet.
- **Concepts explained:** Keeping track of units (cents vs dollars).
- **TODO:** Fix the cart total; add a store or cart test that would catch it.

## 2026-12-29 — Cart total fix reviewed (student's attempt)

- **Did:** The student edited the total in `Cart.tsx`. Review: the price accumulator now adds the quantity accumulator, and the cents sum is still passed to `formatPrice`. Type check and the existing test pass.
- **Options considered:** None.
- **Decision & justification:** Unresolved (not student's call) — bug fix still open.
- **Concepts explained:** Tracing `reduce` by hand; why a passing type check does not prove the maths.
- **TODO:** Fix the cart total; add a test with two different products.

## 2026-12-29 — Cart total fixed (written by the student)

- **Did:** The student fixed both total bugs: the sum adds prices to prices, in dollars, before `formatPrice`. Verified in the built app: three products, 4 units, total $244.23, matching the line totals. Type check, the existing test, format and build pass.
- **Options considered:** Summing in cents and using `formatCents` vs summing dollars and using `formatPrice`.
- **Decision & justification:** Sum in dollars and use `formatPrice`; no reason given.
- **Concepts explained:** None new.
- **TODO:** Unit and E2E tests; 4 lint warnings; deploy.

## 2026-12-29 — First store tests (written by the student)

- **Did:** The student added three cart store tests and a Zustand mock. The store tests pass (3 of 3); `App.test.tsx` fails because the mock file is in `src/__mocks__` instead of the project root, so `zustand` is auto-mocked.
- **Options considered:** `__mocks__/zustand.ts` reset vs `setState` in `beforeEach`.
- **Decision & justification:** Unresolved (not student's call) — both are currently in the files; asked which to keep.
- **Concepts explained:** How `vi.mock` finds a `__mocks__` file; `vi.unmock`.
- **TODO:** Move or remove the mock; place the store test next to the store.

## 2026-12-29 — Product and About page tests (written by the student)

- **Did:** The student moved the Zustand mock to the root, moved the store test next to the store, and added About and Products tests. All six Products tests fail: `vi.mock` points to `@/pages/useProducts`, not the file the test imports.
- **Options considered:** None new.
- **Decision & justification:** Unresolved (not student's call) — bug report.
- **Concepts explained:** `vi.mock` must name the same module as the import.
- **TODO:** Fix the mock path; review what the Products test mocks.

## 2026-12-29 — Unit tests reach the coverage bar (written by the student)

- **Did:** The student added Cart, Header, price and `useProducts` tests and fixed the Products mock path. 28 of 28 tests pass; statements 80.08%, branches 68.75%, functions 86.02%, lines 81.28%. Type check and format pass.
- **Options considered:** Mocking the store vs using the real store in component tests; `__mocks__/zustand.ts` vs manual reset.
- **Decision & justification:** Component tests mock the store and theme hook; no reason given.
- **Concepts explained:** Coverage margin; testing behavior vs calls.
- **TODO:** Theme context tests; 38 lint warning lines; unused `vi.unmock` or mock file; Playwright tests; deploy.

## 2026-12-29 — Theme E2E failure diagnosed

- **Did:** The student wrote four Playwright specs (3 pass) and changed the theme initialisation. The theme spec failed because a preview server started before the change was reused, serving the old build. No code changed by the assistant.
- **Options considered:** None.
- **Decision & justification:** Unresolved (not student's call) — diagnosis only.
- **Concepts explained:** `reuseExistingServer` and stale builds; initial state vs setting state again in an effect.
- **TODO:** Rerun E2E after stopping the old server; check whether `initialRef` and the `system` listener are still needed.

## 2026-12-29 — Playwright specs pass

- **Did:** The student stopped the old preview server and ran `pnpm e2e`: fresh build, 4 of 4 specs pass (add to cart, change quantity, persistence across navigation, theme toggle). Product requests are stubbed with `page.route`.
- **Options considered:** Stubbed responses vs the real API.
- **Decision & justification:** Stub with `page.route`; no reason given.
- **Concepts explained:** None new.
- **TODO:** Theme context tests; lint warnings; theme effect cleanup; deploy.

## 2026-12-29 — PR review (pull request 3)

- **Did:** Reviewed the PR, its CI and the deployed app at the student's request. CI `e2e` passes; CI `check` fails, and locally statements are at 79.22%. On the live site, `/about` and unknown URLs return a host 404 when loaded directly. No app code changed.
- **Options considered:** None.
- **Decision & justification:** Unresolved (not student's call) — review only. Own-words reasons for React Router, the store shape and `persist` are still owed.
- **Concepts explained:** Coverage thresholds; single-page app fallback on a static host.
- **TODO:** Coverage and theme tests; SPA fallback; leftover text and files; lint warnings; PR description (score and item-count line).
