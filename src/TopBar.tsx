// The bar every app has. Left: menu button (small screens), app name and dark mode. Right: language
// and the signed-in user.

import type { Locale } from "app-i18n-ts";
import type { ReactNode } from "react";

import { MenuIcon, MoonIcon, SunIcon } from "./icons.js";
import { LanguageMenu } from "./LanguageMenu.js";
import { messages } from "./messages.js";
import { useTheme } from "./theme.js";
import { UserMenu, type User } from "./UserMenu.js";

export interface TopBarProps {
  appName: string;
  logo?: ReactNode;
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  /** Leave out on the login page. */
  user?: User | undefined;
  onSignOut?: (() => void) | undefined;
  userMenu?: ReactNode;
  /** False only for an app that has no dark colours yet. */
  themeToggle?: boolean;
  /** App-specific controls between the name and the language picker. */
  children?: ReactNode;
  /** Shows the menu button on small screens. AppLayout sets it. */
  onMenu?: (() => void) | undefined;
}

function ThemeToggle({ locale }: { locale: Locale }) {
  const [theme, toggle] = useTheme();
  const m = messages(locale);
  const label = theme === "dark" ? m.lightTheme : m.darkTheme;
  return (
    <button type="button" className="ui-button" aria-label={label} title={label} onClick={toggle}>
      {theme === "dark" ? <SunIcon /> : <MoonIcon />}
    </button>
  );
}

export function TopBar(props: TopBarProps) {
  const { appName, logo, locale, onLocaleChange, user, onSignOut, userMenu, children, onMenu, themeToggle = true } = props;
  return (
    <header className="ui-topbar">
      {onMenu && (
        <button type="button" className="ui-button ui-menu-button" aria-label={messages(locale).openMenu} onClick={onMenu}>
          <MenuIcon />
        </button>
      )}
      <a className="ui-brand" href="/" onClick={(e) => followHome(e)}>
        {logo && <span className="ui-logo">{logo}</span>}
        <span className="ui-app-name">{appName}</span>
      </a>
      {themeToggle && <ThemeToggle locale={locale} />}
      <div className="ui-topbar-extra">{children}</div>
      <LanguageMenu locale={locale} onChange={onLocaleChange} />
      {user && onSignOut && (
        <UserMenu locale={locale} user={user} onSignOut={onSignOut}>
          {userMenu}
        </UserMenu>
      )}
    </header>
  );
}

/** A plain click on the name goes home without reloading a single-page app: router apps listen to
 *  popstate. Modified clicks keep the browser's own behaviour. */
function followHome(e: React.MouseEvent<HTMLAnchorElement>): void {
  if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  if (location.pathname === "/" && !location.search) return;
  history.pushState(null, "", "/");
  dispatchEvent(new PopStateEvent("popstate"));
}
