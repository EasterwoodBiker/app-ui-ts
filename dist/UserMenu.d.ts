import type { Locale } from "app-i18n-ts";
import { type ReactNode } from "react";
export interface User {
    id: string;
    /** Shown instead of the id when the app knows it. */
    name?: string | undefined;
    /** Same-origin picture, e.g. nextcloudAvatar(id); none = initials. */
    avatarUrl?: string | undefined;
}
/** The picture route of nextcloud-login-ts. The id in the query keeps a browser from showing the
 *  previous user's cached picture. */
export declare function nextcloudAvatar(userId: string, routePrefix?: string): string;
export declare function initials(name: string): string;
export interface UserMenuProps {
    locale: Locale;
    user: User;
    onSignOut: () => void;
    /** Extra entries above "Sign out": settings, push notifications. */
    children?: ReactNode;
}
export declare function UserMenu({ locale, user, onSignOut, children }: UserMenuProps): import("react").JSX.Element;
