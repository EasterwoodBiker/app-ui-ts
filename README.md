# app-ui-ts

De gedeelde schil van de eigen React-apps: **bovenbalk**, **zijmenu**, **taalkiezer met vlag**,
**gebruikersfoto** en **licht/donker**. Gebruikt `app-i18n-ts` voor de talen.

## Toevoegen aan een app

```bash
git submodule add https://github.com/EasterwoodBiker/app-ui-ts frontend/vendor/app-ui-ts
```

1. `frontend/package.json`: `"app-ui-ts": "file:vendor/app-ui-ts"`, dan `npm install`.
2. Kopieer `theme-boot.js` naar `frontend/public/` en laad hem in `<head>` van `index.html`. Heeft de
   app een service worker die dit bestand cache-first bewaart, dan zet de library de keuze bij het
   laden alsnog goed (alleen de eerste flits kan verkeerd zijn).
3. `main.tsx`: `import 'app-ui-ts/styles.css'` vóór de eigen stylesheet.
4. Koppel de kleuren in de eigen CSS: `--ui-bg`, `--ui-surface`, `--ui-text`, `--ui-accent`,
   `--ui-accent-text`, `--ui-divider`.

```tsx
const { locale, setLocale } = useI18n()
<AppLayout
  appName="Demo" logo={<Icon />}
  locale={locale} onLocaleChange={setLocale}
  user={{ id: userId, avatarUrl: nextcloudAvatar(userId) }} onSignOut={logout}
  menu={<SideMenu locale={locale} items={items} storageKey="demo.menu" renderLink={link} />}
  routeKey={pathname + search}
>
  {pagina}
</AppLayout>
```

Een app met een eigen tabbalk op de telefoon geeft `drawerOnPhone={false}`. Zonder `menu` geen zijmenu; `<TopBar>` zonder `user` is voor de loginpagina. De foto komt van
`GET /api/auth/avatar` uit `nextcloud-login-ts` (vanaf v1.5.0); zonder foto verschijnen initialen.

## Ontwikkelen

`app-i18n-ts` staat als map naast deze repo. `npm ci`, `npm test`, `npm run typecheck`,
`npm run build` (`dist/` staat in git), `npm run check-dist`.
