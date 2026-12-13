// Sets the theme before first paint: the shared `theme` cookie, else the system setting. A copy of
// this file goes in the app's public/ (not inline, so the Content-Security-Policy can forbid inline
// scripts). Keep it in step with src/theme.ts.
try {
  var chosen = /(?:^|;\s*)theme=(light|dark)(?:;|$)/.exec(document.cookie)
  var theme = chosen ? chosen[1] : matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  document.documentElement.setAttribute('data-theme', theme)
} catch (e) {}
