// The whole page: the bar on top, the menu (when the app has one) on the left, a drawer on small
// screens.

import { useCallback, useEffect, useState, type ReactNode } from "react";

import { TopBar, type TopBarProps } from "./TopBar.js";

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

export function AppLayout({ menu, routeKey, barExtra, drawerOnPhone = true, children, ...bar }: AppLayoutProps) {
  const [drawer, setDrawer] = useState(false);
  const close = useCallback(() => setDrawer(false), []);

  useEffect(close, [routeKey, close]);
  useEffect(() => {
    if (!drawer) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [drawer, close]);

  return (
    <div className={`ui-layout${menu ? " has-menu" : ""}${drawerOnPhone ? "" : " no-drawer"}${drawer ? " drawer-open" : ""}`}>
      <TopBar {...bar} onMenu={menu ? () => setDrawer(true) : undefined}>
        {barExtra}
      </TopBar>
      {menu && (
        <>
          <aside
            className="ui-sidebar"
            onClick={(e) => {
              // Following a link closes the drawer, also the link to the page already open.
              if ((e.target as HTMLElement).closest("a")) close();
            }}
          >
            {menu}
          </aside>
          <div className="ui-backdrop" onClick={close} aria-hidden="true" />
        </>
      )}
      <div className="ui-main">{children}</div>
    </div>
  );
}
