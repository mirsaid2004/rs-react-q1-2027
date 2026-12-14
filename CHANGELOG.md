# Decision log — Weather Dashboard (Task 1)

## 2026-12-10 — Formatter setup (Oxfmt + VS Code)

- **Did:** Installed the Oxc extension and set `oxc.oxc-vscode` as the formatter in the local `.vscode/settings.json`, with format-on-save, for the default case and for `[typescript]`, `[typescriptreact]` and `[scss]`. Changed `formatOnSaveMode` from `"modifications"` to `"file"` so whole files are formatted.
- **Options considered:** Oxc extension (matches the project's `oxfmt` check) vs the Prettier extension (separate config, can disagree with `pnpm format`). Criteria: does the editor output pass `pnpm format`.
- **Decision & justification:** Oxc chosen. Justification owed — student to give a one-line reason in their own words.
- **Concepts explained:** A language-specific setting (`[scss]`, `[typescriptreact]`) overrides the general one, including the student's global user settings. `"modifications"` mode formats only lines git reports as changed, so new untracked files stayed unformatted; `"file"` formats everything. `oxfmt --check` only reports; `pnpm format:fix` rewrites files.
- **TODO:** Run `pnpm format` and confirm it passes. `.vscode/settings.json` is git-ignored, so it stays local.

## 2026-12-10 — Design source and SCSS variables

- **Did:** Designed the UI in Stitch and took the variables from it (brand colours, surface and text colours, border radii) into `src/styles/base/_variables.scss`, loaded in `main.scss` with `@use`.
- **Options considered:** Not recorded at the time of the choice.
- **Decision & justification:** Stitch design as the source for SCSS variables. Justification owed — student to give a one-line reason in their own words.
- **Concepts explained:** Sass `@use` namespaces variables (`variables.$primary`); `@import` is being phased out.
- **TODO:** `main.scss` still uses `@import` for `components/header`; student to look at what `@use` would change there.

## 2026-12-10 — BEM naming for styles

- **Did:** `header.scss` uses block and element names (`.header`, `.header__content`). Student said they meant to use BEM throughout and missed applying it in places.
- **Options considered:** Not recorded at the time of the choice.
- **Decision & justification:** BEM chosen as the naming approach. Justification owed — student to give a one-line reason and say where it applies.
- **Concepts explained:** None this step.
- **TODO:** Check the remaining styles and components for consistent BEM naming.

## 2026-12-10 — Icons without a library

- **Did:** Nothing recorded as decided. An `icons.tsx` file already exists in `src/components/` before a choice was logged.
- **Options considered:** SVG files imported as assets vs inline SVG in React components (a sprite with `<use>` as a variant). Criteria: styling from SCSS (`currentColor`), accessibility (decorative vs labelled), reuse and props, how tests find the icon, loading cost. Reading: Vite static assets, MDN SVG, React components and props.
- **Decision & justification:** Open — student has not yet chosen or justified.
- **Concepts explained:** Why `fill="currentColor"` lets an inline icon inherit text colour.
- **TODO:** Student to choose and give a one-line reason; then confirm `icons.tsx` matches the choice.

## 2026-12-10 — API client: interface or not

- **Did:** `src/helpers/api.ts` has an `ApiClient` class that `implements ApiClientInterface`. Student's class method had an untyped `params` (implicit `any`); explained that `implements` checks the class but does not pass types into it, so the class needs its own annotations. Also pointed out the interface method had no return type and the class method was `private` while the interface listed it as public.
- **Options considered:** Keep the interface vs drop it and rely on the class's own types. Criteria: number of implementations, how tests replace the client without real network calls, who consumes the client, whether the interface only repeats the method signatures. Reading: TypeScript Handbook (classes, `implements`), Vitest mocking docs.
- **Decision & justification:** Drop the interface. Student's reason: it is repetition of what the class already declares.
- **Concepts explained:** `implements` as a check, not a source of types; interface as a contract for callers vs class extras; `URLSearchParams.append` turns `undefined` into the string `"undefined"`, so missing values must be filtered first.
- **TODO:** Student to decide later, in the testing strategy, how the client is replaced in tests (module mock vs other); revisit this decision if a second implementation appears. Class vs plain module of functions was raised as a question and is still open.

## 2026-12-10 — API error handling (`api.ts`, `api-types.ts`)

- **Did:** Typed the geocoding response as a union (`GeocodingSuccessResponse | ErrorResponse`). Replaced the `ErrorEnum` enum with an `as const` object. Wrote `safeFetch`, which turns every failure into a `FetchError` carrying a `type` (`HTTP_ERROR`, `NETWORK_ERROR`, `ABORT_ERROR`, `TIMEOUT_ERROR`), and `getGeocoding`, which returns `{ error: true, type, reason }`. Tested by hand: wifi off, then a timeout with `AbortSignal.timeout(1)`; both now give the right `type`.
- **Options considered:** For the enum: `as const` object, a union of string literals, or both together; criteria were runtime availability, readability at the call site and test ergonomics. For narrowing the union: the `in` operator vs a discriminant property; criteria were whether the types must change, safety when a member is added, and reuse for the forecast response. For recognising the class's own errors: a marker property vs `instanceof`.
- **Decision & justification:** `as const` object instead of `enum`. Student's reason, from their code comment: `erasableSyntaxOnly` is on, so `enum` is not allowed. Narrowing approach and marker-property choice: not yet stated — justification owed.
- **Concepts explained:** `erasableSyntaxOnly` and why `enum` is rejected; narrowing a union before reading its properties; `static` members live on the class, not on instances, so `'_error' in err` was always false until `_error` became an instance property; `response` is unassigned when `fetch` rejects, so reading `response!.status` threw a new `TypeError` in the `catch`; `TimeoutError` comes from `AbortSignal.timeout`, `AbortError` from `abort()`.
- **Bugs found by the manual tests:** (1) the guard misidentified errors, so the wrapped error was never built; (2) `response!.status` crashed on network failure. Student fixed both: `response` now lives inside `try`, and `status` is no longer required for failures that have no response.
- **TODO:** Remove the leftover `sleep(5000)` and `console.log` in `getGeocoding`. Write unit tests for each error type with a faked `fetch`. Student to state the narrowing choice and reasons. Check what a non-JSON HTTP error body now produces for `reason`. `getForecast` is still typed with the geocoding types.

## 2026-12-12 — Error Boundary: how "Try Again" recovers

- **Did:** `src/components/ErrorBoundary.tsx` has the class boundary and a `FallbackComponent` with a "Try Again" button that has no handler yet. Student wants that button to reload the page using the browser's `window` method.
- **Options considered:** Full page reload (`location.reload()`) vs resetting the boundary's state vs remounting the subtree with a `key`. Criteria: whether the cause of the error is still present after a retry, what survives (saved locations promised by the fallback text), how the fallback reaches the action, testability of "click Try Again". Reading: React docs on Error Boundary, MDN `Location.reload()`.
- **Decision & justification:** Full page reload via the `window` method, chosen by the student. Declined by student — chose this option but gave no reason yet. Justification still owed.
- **Concepts explained:** Why the fallback stays visible (`isError` is never reset); `Button` spreads `...rest`, so an `onClick` reaches the real `<button>`.
- **TODO:** Student to add the handler and try it with the test-trigger button. Student to say where saved locations are stored, since the fallback text says they are preserved. Decide how to test the click (jsdom does not implement a real reload, so the method has to be replaced in the test). Boundary placement and what is logged vs shown are still open.

## 2026-12-13 — Error Boundary: "Try Again" wired up

- **Did:** The "Try Again" button in `FallbackComponent` now has an `onClick` that calls `location.reload()`. Follows the 2026-12-12 decision (full page reload).
- **Options considered:** See the 2026-12-12 entry.
- **Decision & justification:** Full page reload, as chosen on 2026-12-12. Declined by student — justification still owed.
- **Concepts explained:** `Button` spreads `...rest`, so the handler reaches the real `<button>`.
- **TODO:** Student to say where saved locations are stored (the fallback text says they are preserved). Test for the click needs a replaced `location.reload`. Boundary placement (`main.tsx` wraps the whole app) and what is logged vs shown are still open. `getDerivedStateFromError` and `componentDidCatch` both set state; student to decide whether both are needed.

## 2026-12-13 — Search state shared through context (`search-context.tsx`)

- **Did:** Created `SearchContext` and `SearchProvider` holding `search` and `unit`, plus a `setValue(key, value)` setter. The setter is typed by indexing into the context type (`SearchContextValue['setValue']`) instead of repeating the signature. `unit` uses a shared `Unit` type; student's first attempt with `Required<...['temperature_unit']>` kept `undefined` because `Required` works on object properties, not on a union.
- **Options considered:** Context vs passing props / lifting state; one generic `setValue` vs separate `setUnit` and `setSearch`. Criteria: how far down the tree the values travel, re-renders of consumers when either value changes, how a test wraps what it renders, where the provider sits relative to the `ErrorBoundary`. Reading: React docs on context, `docs/hooks.md` (Basic Hooks, `useContext`).
- **Decision & justification:** Context with a single generic `setValue`, chosen by the student. Justification not yet given — owed. Whether `useState` or `useReducer` fits the shared state was not discussed for this context.
- **Concepts explained:** Create / provide / consume; React 19 renders the context directly (`<SearchContext value=...>`); indexed access types; why `Required` did not remove `undefined` and what `NonNullable` / `Exclude` do instead.
- **TODO:** Student to give the reason for context over props. A consumer hook (`useSearchContext`) exists and should be checked for the "missing provider" case. The `value` object is rebuilt on every render of the provider; student to consider what that costs. The saved-locations collection decision (`useState` vs `useReducer`) is still open.

## 2026-12-13 — Forecast fetching hook (`useFetchForecast.ts`)

- **Did:** A custom hook reads `search` and `unit` from the context and, in a `useEffect`, calls geocoding and then the forecast with an `AbortController` per request, aborting both in the cleanup. It returns `{ fetching, data }`.
- **Options considered:** Effect-based fetching with abort and stale-response handling vs other patterns. Criteria: cleanup, no state updates after unmount, no duplicate requests, how aborted results are treated. Reading: `docs/hooks.md` (Basic Hooks, `useEffect`, Custom Hooks).
- **Decision & justification:** Custom hook with effect and abort, written by the student. Justification for the hook boundary and for how an aborted request is treated: not yet stated — owed.
- **Concepts explained:** One controller per effect run, aborted in the cleanup.
- **TODO:** Student to review these in their own code and decide: on the geocoding error path the function returns before `setFetching(false)`, so what does the loading state do then? What happens to `data` when a request is aborted (`ABORT_ERROR` is stored as an error)? In `Weather.tsx`, `isError` is checked before `isNotFound`, so which branch can `NOT_FOUND` reach? Debug leftovers to remove: `console.log` calls, `sleep(1000)`, and the extra `<WeatherSuccess />` / `<WeatherLoading />` rendered after the conditional. Tests for the hook are not written.

## 2026-12-13 — Narrowing the `NOT_FOUND` error in `Weather.tsx`

- **Did:** The student's first `isNotFound` used a conditional type after `data is`, which does not describe a type to narrow to and whose body was looser than its claim (`'error' in data` is true for every error). Replaced by a boolean helper: `isError(data) && data.type === ErrorEnum.NOT_FOUND`.
- **Options considered:** Type predicate for the narrower error shape; checking `data.type` after `isError`; a discriminated union with one member per error type. Criteria: whether the UI branches differently for `NOT_FOUND`, how much typing is needed, safety when an error type is added. Reading: TypeScript Handbook (Narrowing, Utility Types).
- **Decision & justification:** Student chose a different check than the type predicate. Their reason has not been stated — owed.
- **Concepts explained:** A type predicate is a promise TypeScript does not verify; a conditional type evaluates to a type, it is not a predicate target; `Extract` and distributive conditional types.
- **TODO:** Student to say which approach they chose and why. The helper currently returns `boolean`, so it does not narrow; student to decide whether that matters at the call site.

## 2026-12-13 — Testing strategy (not yet decided)

- **Did:** `git push` is blocked by `pnpm test`: `src/App.test.tsx` looks for a heading "Weather Dashboard" that the real UI no longer renders. It is the only test in the repo.
- **Options considered:** Update the assertion, replace it with a test of real behaviour, or push with `--no-verify`. Criteria: what deserves a test (update logic, hooks, loading/error UI, boundary fallback), asserting user-visible behaviour with RTL and `userEvent`, mocking the network so no real requests run. Reading: `docs/README.md` (Vitest and RTL links).
- **Decision & justification:** Unresolved (not student's call) — not yet reached; the student has not chosen an option.
- **Concepts explained:** Why the starter test broke; jsdom cannot do a real `location.reload`, so the test has to replace it.
- **TODO:** Student to fix or replace the failing test before pushing, decide how `fetch` and the API client are faked, and cover the coverage bar from `docs/TASK.md` (statements >= 80).

## 2026-12-14 — TypeScript utility types and weather helpers (concepts used in `WeatherSuccess.tsx`, `api-types.ts`, `search-context.tsx`)

- **Did:** Student asked a series of TypeScript and browser questions and applied the answers in their own code:
  - `Extract` / `Exclude` on `ErrorEnumType` in `src/types/api-types.ts` (the `NOT_FOUND` error shape vs all other error types).
  - `Omit` / `Pick` on component and context types: `Omit<React.ComponentProps<'button'>, 'type'>` in `Button.tsx`, `Omit<SearchContextValue, 'setValue'>` and `Pick<SearchContextValue, 'unit' | 'search'>` in `search-context.tsx`, `Omit` / `Pick` on `WeatherBuildResponse` in `WeatherSuccess.tsx`.
  - Indexing an array type with `number` to get the element type (`WeatherDaysList[number]` in `WeatherSuccess.tsx`).
  - Relative time labels with `Intl.RelativeTimeFormat` (`numeric: 'auto'`, `style: 'narrow'`) and weekday comparison with `Date.getDay()` in `WeatherSuccess.tsx`.
  - A `visibilitychange` listener on `document`, added and removed in an effect, in `WeatherSuccess.tsx`.
- **Options considered:** Relative time: `Intl.RelativeTimeFormat` vs own threshold function vs a date library (criteria: output shape such as `3m`, choosing the unit, dependencies, testability). Removing keys: `Omit` for types vs rest destructuring for values. Focus refetch: browser events `visibilitychange`, `focus` / `blur`, `online` / `offline`, and whether a library is allowed (criteria: what a refetch does to the per-item lifecycle, freshness vs request volume). Reading: TypeScript Handbook (Utility Types, Indexed Access Types, Conditional Types), MDN `Intl.RelativeTimeFormat`, `Date`, `visibilitychange`.
- **Decision & justification:** Student chose `Intl.RelativeTimeFormat` for relative time and a `visibilitychange` listener for tab-return behaviour. Reasons not yet stated — owed. Whether to build the refetch-on-return behaviour themselves vs use a data-fetching library was asked and not answered; check `docs/TASK.md` for what is allowed.
- **Concepts explained:** `Required` works on object properties, not on a union (use `NonNullable` / `Exclude`); `Omit` / `Pick` act on object types and `Exclude` / `Extract` on unions; `Omit` is built from `Pick` and `Exclude<keyof T, K>`; the element type of an array type is `T[number]`; `setDate` mutates the `Date`; adding 24 hours is not the same as the next calendar day; `new Date('YYYY-MM-DD')` is parsed as UTC; a type predicate is a promise TypeScript does not check; the midpoint of min and max is an estimate, not a real daily average.
- **TODO:** Student to give one-line reasons for the two choices above. Weekday logic in `WeatherSuccess.tsx` (around lines 49–54) is hand-written and untested; a small pure function with a few cases (Sunday, month end, daylight-saving change) would be easy to test. The `visibilitychange` listener sits inside a component; student to decide whether it belongs in a custom hook and what it should do when the data is still fresh.

## 2026-12-14 — Saved-locations state: reducer in context (`saved-locations-context.tsx`) and the double-add bug

- **Did:** Student wrote `SavedLocationsProvider` with a `useReducer` (actions `ADD`, `REMOVE`, `PATCH`, `RELOAD`, `SYNC_DATA`), per-item `reloadSavedLocation`, and persistence through a `useLocalStorage` hook that reads the initial state and writes on every change. Adding a location produced two items. Student found the cause: the `ADD` case called `state.push(...)` and so changed its input; React's StrictMode runs reducers twice in development, so the push happened twice on the same array. Fixed by returning a new array (`[...state, newItem]`).
- **Options considered:** `useState` vs `useReducer` for the collection and the per-item lifecycle (criteria: consistency of add / remove / refetch, how `idle → loading → success/error` is expressed, unit-testing the update logic in isolation). One context holding `{ state, dispatch }` vs two contexts (state and dispatch) vs no context (criteria: number of consumers, re-renders of components that only dispatch, where the provider sits relative to the `ErrorBoundary`). How to create an id: API place id, `crypto.randomUUID()`, counter, timestamp, coordinate-based key (criteria: duplicate detection, stability across reloads, collisions in the same millisecond, generating outside the reducer to keep it pure). What to do with cached weather on load: show cache and refetch on click, refetch automatically, refetch if the cache is old, or refetch every time (criteria: first paint, number of requests, honesty of "updated Xm ago", status after reload). Reading: `docs/hooks.md` (Basic and Advanced Hooks, Custom Hooks), React docs on reducers with context and on keeping components pure.
- **Decision & justification:** `useReducer` in a context, one combined provider, chosen by the student by implementation. Declined by student — no reason given for `useReducer` over `useState`, for the single combined context, or for the id approach (currently `Date.now().toString()`); justification owed for each. The cache-on-load behaviour was asked and not yet decided.
- **Concepts explained:** A reducer is a pure function and must not change its arguments; StrictMode double-calls reducers in development to expose this; `[...state]` after `push` does not help because the original array was already changed; `Partial<T>`; `Dispatch<Action>`; what `idle` and `success` mean and the transitions between statuses; the combined-context value object is rebuilt on every render of the provider; coordinates are not a reliable id (the forecast API returns the grid point's coordinates, not necessarily the requested ones).
- **Bugs found by the student's own testing:** double add (above). Flagged but not yet confirmed by the student: the `REMOVE` case filters with `===` where the condition should keep the other items; `reloadSavedLocation` reads `savedLocations` after an `await`, so it may see an old list; the `Date.now()` id can collide when items are created in the same millisecond or collide with stored ids.
- **TODO:** Student to give reasons for the three choices above. Check `REMOVE` in the browser. Decide id strategy and whether duplicates are detected by name (`isAlreadyExist` compares names) or by something sturdier. Unit tests for the reducer (add, remove, patch, reload, sync) need no React rendering. Decide how the `RELOAD` transition and the abort controller interact when an item is removed mid-fetch. The commented-out `SYNC_DATA` effect and `initialRef` are leftovers to remove or explain.

## 2026-12-14 — Loading saved locations from storage: initial state instead of an effect

- **Did:** Student questioned whether the commented-out `SYNC_DATA` effect in `saved-locations-context.tsx` was needed, since the reducer's initial state already reads `savedLocations` from `localStorage` (`getItem('savedLocations') || []`), and the app worked without the effect. Student decided not to use the effect.
- **Options considered:** Read storage in the `useReducer` initial state (second argument) vs read storage in the init function (third argument) vs load in an effect after the first render. Criteria: extra render and empty first paint, how often `localStorage` is read and parsed, what happens when the stored JSON is invalid, where the reading logic lives (provider vs `useLocalStorage`), testing the load. Reading: React docs on `useReducer` (avoiding recreating the initial state) and "You Might Not Need an Effect".
- **Decision & justification:** No effect; initial state read at creation. Student's reason: the reducer already loads the saved data and the app works without the effect. (Their own observation; the trade-offs below were pointed out, not yet decided.)
- **Concepts explained:** The second argument of `useReducer` is used only on the first render; an effect that loads storage would cause an extra render and a possible empty first paint; the current line is evaluated on every render, so `getItem` and `JSON.parse` run each time although React uses only the first result (the third argument, an init function, avoids this); invalid stored JSON throws during render and the retry button's reload would hit the same data; the remaining write effect also writes the just-read value back on the first render.
- **TODO:** Student to try the init function and compare how often `localStorage.getItem` is called. Decide what happens with invalid or wrongly-shaped stored data. Remove the commented-out effect and the unused `initialRef`. Decide whether storage reading belongs in the provider or inside `useLocalStorage`, and how a test sets up and cleans up storage. Reasons for the custom-hook boundary (`useLocalStorage`) are still owed.

## 2026-12-14 — Deployment: pnpm install blocked on a build script (`pnpm-workspace.yaml`)

- **Did:** The first deploy failed during `pnpm install` with `ERR_PNPM_IGNORED_BUILDS` for `@parcel/watcher@2.6.0`. Cause: the committed `pnpm-workspace.yaml` held a placeholder (`'@parcel/watcher': set this to true or false`) written by pnpm when an install script is waiting for an answer, so a clean install in CI stopped. Student set the value to `false`, ran a clean install and build, and the build works. `pnpm why` shows `@parcel/watcher` comes in through `sass`, which `sass-embedded` depends on.
- **Options considered:** `true` (allow the package's install script) vs `false` (skip it explicitly). Criteria: what the package is for (file watching for Sass's watch mode), whether a deploy build needs it, whether prebuilt platform packages make the script unnecessary, verifying with a clean install and build, the security cost of running dependency scripts at install time. Reading: pnpm docs (`allowBuilds`, `pnpm approve-builds`).
- **Decision & justification:** `false`, chosen by the student; verified by a clean install and a successful build. Declined by student — no reason given for `false` over `true`; justification still owed.
- **Concepts explained:** Newer pnpm versions do not run dependencies' install scripts unless allowed; the placeholder value is not a boolean and blocks CI; a fresh CI install shows what an old local install hides; the deploy builds from the repository, so the fix must be committed and pushed.
- **TODO:** Student to commit and push `pnpm-workspace.yaml` and confirm the deploy succeeds, then confirm the deployed app works (search, add, remove, refetch, reload keeps saved items). Student to say which host is used and why, and to put the live link in the PR description. Check `pnpm dev` still starts with `false`. Reason for the choice owed.

## 2026-12-14 — Error Boundary test trigger (`widgets/error-boundary/`)

- **Did:** Moved the boundary into `src/widgets/error-boundary/` (`ErrorBoundary.tsx`, `FallbackComponent.tsx`, `ErrorTrigger.tsx`, `type.ts`, `index.ts`). Added an `ErrorTrigger` card rendered in `App.tsx` with a "Trigger error" button. The button sets a `showError` state, and the component throws an `Error` during its render when that state is true, so the throw reaches the boundary that wraps the whole app in `main.tsx` and the fallback appears. Layout bug found by the student: the card did not span all three grid columns because `grid-column: 1/3` ends at line 3 (two columns); the student changed it to `1/4` and it works.
- **Options considered:** How to cause a render-time error (a state flag read during render, a throwing state updater, rendering something invalid); where the trigger and boundary live (one boundary around the whole app, or boundaries per widget); what is logged vs shown (error text and component stack in the fallback, a deliberate log in `componentDidCatch`); always visible vs development only. Criteria: errors in event handlers are not caught by boundaries, only render-time throws are; whether a test can trigger it and assert the fallback; what "Try Again" does afterwards; how much code it adds. Reading: `docs/README.md` (Error Boundary link, React docs on what boundaries do and do not catch).
- **Decision & justification:** Render-time throw driven by a state flag, in a card placed inside the app under the single app-wide boundary, always visible. Declined by student — chose these in code but gave no reasons; justification owed for each. Boundary placement (one app-wide boundary vs per widget) and visibility (always vs development only) were not discussed explicitly.
- **Concepts explained:** A boundary catches errors thrown during render and lifecycle, not in event handlers (so the button sets state and the throw happens on the next render); grid lines are the edges between columns, so three columns have four lines and `1/3` covers two columns; a `max-width` on the card limits its width even when the grid area is wider.
- **TODO:** `componentDidCatch` only sets state and does not log, but the task asks that the error is logged: student to decide what to log and with which method. Decide whether the trigger should be visible on the deployed site. Check that the 600px `max-width` on `.error-trigger` still looks right across all three columns. Write a test: click the button, assert the fallback appears, and assert the log call. Typo in the thrown message (`simulaion`).

## 2026-12-14 — Network mocking for tests (MSW, Node server)

- **Did:** Added `msw` as a dev dependency. Created `src/mocks/` (`handlers.ts`, `node.ts`, `browser.ts`) and generated `public/mockServiceWorker.js`. `vitest.setup.ts` starts the Node server before all tests, resets handlers after each test and closes it afterwards. `main.tsx` starts the browser worker only when `VITE_MSW_ENABLED` is `'true'` and waits for it with a top-level `await` before rendering (the student replaced the `.then()` chain to clear the `prefer-top-level-await` lint warning; `pnpm build` passes).
- **Options considered:** MSW with the Node server (tests), MSW with the browser worker (manual runs of the app), faking `fetch` or the `apiBase` client with `vi.fn()` / `vi.mock`. Criteria: where the tests run (Vitest in Node), whether the code under test can stay unchanged, what ships to production (`public/` is copied to the deployed site), setup time before the deadline. Reading: `docs/README.md` (Vitest / RTL links), MSW docs on Node and browser integration.
- **Decision & justification:** MSW with the Node server for tests, chosen by the student. Declined by student — no reason given; justification owed.
- **Concepts explained:** The browser worker needs a service worker file served from the site root, while the Node server needs no file in `public/`; anything in `public/` is deployed.
- **TODO:** Student to say why the Node server over faking `fetch`/`apiBase`, and whether the browser worker and `mockServiceWorker.js` are needed at all (they are only for manual runs and ship to production). Check the worker is not started in the deployed build. Per-test overrides with `server.use(...)` for error cases (HTTP error, network error, not found).
