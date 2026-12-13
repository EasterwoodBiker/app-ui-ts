import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { MenuIcon, MoonIcon, SunIcon } from "./icons.js";
import { LanguageMenu } from "./LanguageMenu.js";
import { messages } from "./messages.js";
import { useTheme } from "./theme.js";
import { UserMenu } from "./UserMenu.js";
function ThemeToggle({ locale }) {
    const [theme, toggle] = useTheme();
    const m = messages(locale);
    const label = theme === "dark" ? m.lightTheme : m.darkTheme;
    return (_jsx("button", { type: "button", className: "ui-button", "aria-label": label, title: label, onClick: toggle, children: theme === "dark" ? _jsx(SunIcon, {}) : _jsx(MoonIcon, {}) }));
}
export function TopBar(props) {
    const { appName, logo, locale, onLocaleChange, user, onSignOut, userMenu, children, onMenu, themeToggle = true } = props;
    return (_jsxs("header", { className: "ui-topbar", children: [onMenu && (_jsx("button", { type: "button", className: "ui-button ui-menu-button", "aria-label": messages(locale).openMenu, onClick: onMenu, children: _jsx(MenuIcon, {}) })), _jsxs("a", { className: "ui-brand", href: "/", onClick: (e) => followHome(e), children: [logo && _jsx("span", { className: "ui-logo", children: logo }), _jsx("span", { className: "ui-app-name", children: appName })] }), themeToggle && _jsx(ThemeToggle, { locale: locale }), _jsx("div", { className: "ui-topbar-extra", children: children }), _jsx(LanguageMenu, { locale: locale, onChange: onLocaleChange }), user && onSignOut && (_jsx(UserMenu, { locale: locale, user: user, onSignOut: onSignOut, children: userMenu }))] }));
}
/** A plain click on the name goes home without reloading a single-page app: router apps listen to
 *  popstate. Modified clicks keep the browser's own behaviour. */
function followHome(e) {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
        return;
    e.preventDefault();
    if (location.pathname === "/" && !location.search)
        return;
    history.pushState(null, "", "/");
    dispatchEvent(new PopStateEvent("popstate"));
}
