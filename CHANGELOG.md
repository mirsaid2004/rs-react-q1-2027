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
