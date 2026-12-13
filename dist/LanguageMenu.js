import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// The language picker: the chosen language's flag; the list shows flag and name.
import { LOCALE_NAMES, LOCALES } from "app-i18n-ts";
import { Flag } from "./flags.js";
import { messages } from "./messages.js";
import { usePopover } from "./popover.js";
export function LanguageMenu({ locale, onChange }) {
    const { open, toggle, close, ref } = usePopover();
    const label = `${messages(locale).language}: ${LOCALE_NAMES[locale]}`;
    return (_jsxs("div", { className: "ui-popover", ref: ref, children: [_jsx("button", { type: "button", className: "ui-button", "aria-expanded": open, "aria-label": label, title: label, onClick: toggle, children: _jsx(Flag, { locale: locale }) }), open && (_jsx("ul", { className: "ui-panel", children: LOCALES.map((l) => (_jsx("li", { children: _jsxs("button", { type: "button", className: "ui-option", lang: l, "aria-current": l === locale ? "true" : undefined, onClick: () => {
                            onChange(l);
                            close();
                        }, children: [_jsx(Flag, { locale: l }), LOCALE_NAMES[l]] }) }, l))) }))] }));
}
