import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { ChevronIcon } from "./icons.js";
import { messages } from "./messages.js";
const plainLink = (props) => _jsx("a", { ...props });
export function containsActive(node) {
    return Boolean(node.active) || (node.children?.some(containsActive) ?? false);
}
/** Ids of the sections on the way to the current page (the section itself included). */
export function openPath(nodes) {
    return nodes.flatMap((n) => (n.children && containsActive(n) ? [n.id, ...openPath(n.children)] : []));
}
function load(key) {
    try {
        const raw = JSON.parse(localStorage.getItem(key) ?? "[]");
        return new Set(Array.isArray(raw) ? raw.filter((x) => typeof x === "string") : []);
    }
    catch {
        return new Set();
    }
}
export function SideMenu({ locale, items, storageKey, renderLink = plainLink }) {
    const m = messages(locale);
    const here = openPath(items).join("|");
    const [open, setOpen] = useState(() => new Set([...load(storageKey), ...openPath(items)]));
    useEffect(() => {
        const ids = here ? here.split("|") : [];
        setOpen((prev) => (ids.every((i) => prev.has(i)) ? prev : new Set([...prev, ...ids])));
    }, [here]);
    useEffect(() => {
        try {
            localStorage.setItem(storageKey, JSON.stringify([...open]));
        }
        catch {
            // Private mode or a full quota: the menu still works, it just forgets.
        }
    }, [open, storageKey]);
    const toggle = (id) => setOpen((prev) => {
        const next = new Set(prev);
        if (next.has(id))
            next.delete(id);
        else
            next.add(id);
        return next;
    });
    const content = (node) => (_jsxs(_Fragment, { children: [node.icon && _jsx("span", { className: "ui-menu-icon", children: node.icon }), _jsx("span", { children: node.label })] }));
    const render = (node, level) => {
        const current = node.active ? "page" : undefined;
        if (!node.children) {
            return (_jsx("li", { children: renderLink({
                    href: node.href ?? "/",
                    className: `ui-menu-item${node.active ? " is-active" : ""}`,
                    "aria-current": current,
                    children: content(node),
                }) }, node.id));
        }
        const isOpen = open.has(node.id);
        const title = node.title ?? (typeof node.label === "string" ? node.label : node.id);
        const parent = !node.active && containsActive(node);
        const listId = `ui-menu-${node.id}`;
        return (_jsxs("li", { className: "ui-menu-section", children: [_jsxs("div", { className: `ui-menu-row level-${level}${node.active ? " is-active" : ""}${parent ? " is-parent" : ""}`, children: [_jsx("button", { type: "button", className: "ui-menu-chevron", "aria-expanded": isOpen, "aria-controls": isOpen ? listId : undefined, "aria-label": isOpen ? m.collapse(title) : m.expand(title), onClick: () => toggle(node.id), children: _jsx(ChevronIcon, {}) }), node.href ? (renderLink({ href: node.href, className: "ui-menu-link", "aria-current": current, children: content(node) })) : (_jsx("button", { type: "button", className: "ui-menu-link", onClick: () => toggle(node.id), children: content(node) }))] }), isOpen && (_jsx("ul", { className: "ui-menu-list", id: listId, children: node.children.map((c) => render(c, level + 1)) }))] }, node.id));
    };
    return (_jsx("nav", { className: "ui-menu", "aria-label": m.mainMenu, children: _jsx("ul", { className: "ui-menu-list", children: items.map((n) => render(n, 1)) }) }));
}
