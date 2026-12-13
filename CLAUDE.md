# CLAUDE.md -- app-ui-ts

Shared app shell (top bar, side menu, language flags, user picture, theme) for Erwin's own React
apps. The rule for apps is in `~/SourceCode/CLAUDE.md` ("Top bar and menu in own apps"); how to
add it is in `README.md` (Dutch, on purpose).

- **Change the bar here, never in an app.** An app only passes props and sets the `--ui-*` colours.
- **`dist/` is committed** (a `file:` dependency is not built by `npm ci`): `npm run build` before
  committing a change to `src/`; `npm run check-dist` catches a stale one.
- **No dependencies** besides the peers `react` and `app-i18n-ts`; icons and flags are inline SVG.
  A new library needs Erwin's approval.
- **No router:** `SideMenu` takes `renderLink`.
- `theme-boot.js` is copied into each app's `public/`; it and `src/theme.ts` read the same cookie.
- CSS classes start with `ui-`; the stylesheet must not style bare elements.
- This repo is public so that CI can fetch it without a key: keep names, hosts and secrets out.
