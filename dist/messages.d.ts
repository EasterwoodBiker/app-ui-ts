import { type Locale } from "app-i18n-ts";
export declare function messages(locale: Locale): {
    openMenu: string;
    mainMenu: string;
    expand: (title: string) => string;
    collapse: (title: string) => string;
    darkTheme: string;
    lightTheme: string;
    account: (user: string) => string;
    signOut: string;
    language: string;
} | {
    openMenu: string;
    mainMenu: string;
    expand: (title: string) => string;
    collapse: (title: string) => string;
    darkTheme: string;
    lightTheme: string;
    account: (user: string) => string;
    signOut: string;
    language: string;
} | {
    openMenu: string;
    mainMenu: string;
    expand: (title: string) => string;
    collapse: (title: string) => string;
    darkTheme: string;
    lightTheme: string;
    account: (user: string) => string;
    signOut: string;
    language: string;
};
