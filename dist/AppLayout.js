import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// The whole page: the bar on top, the menu (when the app has one) on the left, a drawer on small
// screens.
import { useCallback, useEffect, useState } from "react";
import { TopBar } from "./TopBar.js";
export function AppLayout({ menu, routeKey, barExtra, drawerOnPhone = true, children, ...bar }) {
    const [drawer, setDrawer] = useState(false);
    const close = useCallback(() => setDrawer(false), []);
    useEffect(close, [routeKey, close]);
    useEffect(() => {
        if (!drawer)
            return;
        const onKey = (e) => e.key === "Escape" && close();
        addEventListener("keydown", onKey);
        return () => removeEventListener("keydown", onKey);
    }, [drawer, close]);
    return (_jsxs("div", { className: `ui-layout${menu ? " has-menu" : ""}${drawerOnPhone ? "" : " no-drawer"}${drawer ? " drawer-open" : ""}`, children: [_jsx(TopBar, { ...bar, onMenu: menu ? () => setDrawer(true) : undefined, children: barExtra }), menu && (_jsxs(_Fragment, { children: [_jsx("aside", { className: "ui-sidebar", onClick: (e) => {
                            // Following a link closes the drawer, also the link to the page already open.
                            if (e.target.closest("a"))
                                close();
                        }, children: menu }), _jsx("div", { className: "ui-backdrop", onClick: close, "aria-hidden": "true" })] })), _jsx("div", { className: "ui-main", children: children })] }));
}
