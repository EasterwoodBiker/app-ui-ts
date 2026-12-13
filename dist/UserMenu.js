import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { messages } from "./messages.js";
import { usePopover } from "./popover.js";
/** The picture route of nextcloud-login-ts. The id in the query keeps a browser from showing the
 *  previous user's cached picture. */
export function nextcloudAvatar(userId, routePrefix = "/api/auth") {
    return `${routePrefix}/avatar?u=${encodeURIComponent(userId)}`;
}
export function initials(name) {
    const words = name.split(/[^\p{L}\p{N}]+/u).filter(Boolean);
    const letters = words.length > 1 ? `${words[0][0]}${words.at(-1)[0]}` : (words[0] ?? "").slice(0, 2);
    return letters.toUpperCase() || "?";
}
export function UserMenu({ locale, user, onSignOut, children }) {
    const { open, toggle, close, ref } = usePopover();
    const [failed, setFailed] = useState(false);
    useEffect(() => setFailed(false), [user.avatarUrl]);
    const m = messages(locale);
    const name = user.name ?? user.id;
    const label = m.account(name);
    return (_jsxs("div", { className: "ui-popover", ref: ref, children: [_jsx("button", { type: "button", className: "ui-avatar", "aria-expanded": open, "aria-label": label, title: label, onClick: toggle, children: user.avatarUrl && !failed ? (_jsx("img", { src: user.avatarUrl, alt: "", width: "36", height: "36", onError: () => setFailed(true) })) : (_jsx("span", { "aria-hidden": "true", children: initials(name) })) }), open && (_jsxs("div", { className: "ui-panel ui-panel-user", onClick: (e) => {
                    // A link to another page closes the menu; a switch like push notifications does not.
                    if (e.target.closest("a"))
                        close();
                }, children: [_jsx("div", { className: "ui-panel-title", children: label }), children, _jsx("button", { type: "button", className: "ui-option", onClick: onSignOut, children: m.signOut })] }))] }));
}
