export type Theme = "light" | "dark";
export declare const THEME_COOKIE = "theme";
export declare function themeFromCookie(header: string): Theme | undefined;
export declare function themeCookie(theme: Theme, options?: {
    domain?: string | undefined;
    secure?: boolean;
}): string;
export declare function setTheme(theme: Theme): void;
/** The theme on screen and a function that flips it. Every user of the hook stays in step. */
export declare function useTheme(): [Theme, () => void];
