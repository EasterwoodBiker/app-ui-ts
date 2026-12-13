import type { Locale } from "app-i18n-ts";
import type { ReactNode } from "react";
import { type User } from "./UserMenu.js";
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
export declare function TopBar(props: TopBarProps): import("react").JSX.Element;
