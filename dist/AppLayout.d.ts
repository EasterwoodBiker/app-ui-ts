import { type ReactNode } from "react";
import { type TopBarProps } from "./TopBar.js";
export interface AppLayoutProps extends Omit<TopBarProps, "onMenu" | "children"> {
    /** Usually a <SideMenu>. Leave out for an app with one page. */
    menu?: ReactNode;
    /** Changes on navigation (pathname + search): closes the drawer. */
    routeKey?: string;
    /** False for an app with its own tab bar on phones: no menu there, neither button nor drawer. */
    drawerOnPhone?: boolean;
    /** App-specific controls in the bar. */
    barExtra?: ReactNode;
    children: ReactNode;
}
export declare function AppLayout({ menu, routeKey, barExtra, drawerOnPhone, children, ...bar }: AppLayoutProps): import("react").JSX.Element;
