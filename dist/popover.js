// Open/closed state for the bar's dropdowns: closes on Escape and on a press outside.
import { useCallback, useEffect, useRef, useState } from "react";
export function usePopover() {
    const [open, setOpen] = useState(false);
    const ref = useRef(null);
    const close = useCallback(() => setOpen(false), []);
    useEffect(() => {
        if (!open)
            return;
        const onPress = (e) => {
            if (!ref.current?.contains(e.target))
                close();
        };
        const onKey = (e) => {
            if (e.key !== "Escape")
                return;
            close();
            ref.current?.querySelector("button")?.focus();
        };
        document.addEventListener("pointerdown", onPress);
        document.addEventListener("keydown", onKey);
        return () => {
            document.removeEventListener("pointerdown", onPress);
            document.removeEventListener("keydown", onKey);
        };
    }, [open, close]);
    return { open, toggle: () => setOpen((v) => !v), close, ref };
}
