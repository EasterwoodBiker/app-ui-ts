import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const FLAGS = {
    // English: the Union Jack (the app formats as en-GB).
    en: (_jsxs(_Fragment, { children: [_jsx("path", { fill: "#012169", d: "M0 0h60v40H0z" }), _jsx("path", { stroke: "#fff", strokeWidth: "8", d: "m0 0 60 40M60 0 0 40" }), _jsx("path", { stroke: "#c8102e", strokeWidth: "3", d: "m0 0 60 40M60 0 0 40" }), _jsx("path", { stroke: "#fff", strokeWidth: "13", d: "M30 0v40M0 20h60" }), _jsx("path", { stroke: "#c8102e", strokeWidth: "8", d: "M30 0v40M0 20h60" })] })),
    nl: (_jsxs(_Fragment, { children: [_jsx("path", { fill: "#ae1c28", d: "M0 0h60v13.34H0z" }), _jsx("path", { fill: "#fff", d: "M0 13.33h60v13.34H0z" }), _jsx("path", { fill: "#21468b", d: "M0 26.66h60V40H0z" })] })),
    de: (_jsxs(_Fragment, { children: [_jsx("path", { fill: "#000", d: "M0 0h60v13.34H0z" }), _jsx("path", { fill: "#d00", d: "M0 13.33h60v13.34H0z" }), _jsx("path", { fill: "#ffce00", d: "M0 26.66h60V40H0z" })] })),
};
export function Flag({ locale }) {
    return (_jsx("svg", { className: "ui-flag", width: "24", height: "16", viewBox: "0 0 60 40", "aria-hidden": "true", children: FLAGS[locale] }));
}
