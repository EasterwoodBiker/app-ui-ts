import type { Locale } from "app-i18n-ts";
import { type ReactNode } from "react";
export interface MenuNode {
    /** Unique in the menu; also the key under which "open" is remembered. */
    id: string;
    label: ReactNode;
    /** Plain-text name of a section, for its expand button. Default: label when it is a string. */
    title?: string;
    href?: string;
    icon?: ReactNode;
    /** This is the page on screen. */
    active?: boolean;
    children?: MenuNode[] | undefined;
}
export interface LinkProps {
    href: string;
    className: string;
    "aria-current": "page" | undefined;
    children: ReactNode;
}
export type RenderLink = (props: LinkProps) => ReactNode;
export declare function containsActive(node: MenuNode): boolean;
/** Ids of the sections on the way to the current page (the section itself included). */
export declare function openPath(nodes: readonly MenuNode[]): string[];
export interface SideMenuProps {
    locale: Locale;
    items: readonly MenuNode[];
    /** localStorage key, e.g. "infrastatus.menu". */
    storageKey: string;
    renderLink?: RenderLink;
}
export declare function SideMenu({ locale, items, storageKey, renderLink }: SideMenuProps): import("react").JSX.Element;
