// Light or dark, one choice for all apps: the `theme` cookie on the parent domain, next to `lang`.
// Without a choice the system setting is followed. theme-boot.js sets data-theme before first
// paint; keep the two in step.
import { sharedCookieDomain } from "app-i18n-ts";
import { useSyncExternalStore } from "react";
export const THEME_COOKIE = "theme";
export function themeFromCookie(header) {
    const value = /(?:^|;\s*)theme=(light|dark)(?:;|$)/.exec(header)?.[1];
    return value;
}
export function themeCookie(theme, options = {}) {
    const parts = [`${THEME_COOKIE}=${theme}`, "Path=/", "Max-Age=31536000", "SameSite=Lax"];
    if (options.domain)
        parts.push(`Domain=${options.domain}`);
    if (options.secure)
        parts.push("Secure");
    return parts.join("; ");
}
// theme-boot.js normally did this before first paint. A service worker can still serve an older
// copy of that file, so the choice is applied again here.
if (typeof document !== "undefined") {
    const chosen = themeFromCookie(document.cookie);
    if (chosen)
        document.documentElement.setAttribute("data-theme", chosen);
}
const listeners = new Set();
function subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
}
function currentTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}
export function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    document.cookie = themeCookie(theme, {
        domain: sharedCookieDomain(location.hostname),
        secure: location.protocol === "https:",
    });
    for (const listener of listeners)
        listener();
}
/** The theme on screen and a function that flips it. Every user of the hook stays in step. */
export function useTheme() {
    const theme = useSyncExternalStore(subscribe, currentTheme, () => "light");
    return [theme, () => setTheme(theme === "dark" ? "light" : "dark")];
}
