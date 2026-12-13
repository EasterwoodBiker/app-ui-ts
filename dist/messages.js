// The bar's own texts, so an app does not have to translate them. Sign out and Language come from
// app-i18n-ts.
import { common } from "app-i18n-ts";
const en = {
    openMenu: "Open menu",
    mainMenu: "Main menu",
    expand: (title) => `Expand ${title}`,
    collapse: (title) => `Collapse ${title}`,
    darkTheme: "Dark theme",
    lightTheme: "Light theme",
    account: (user) => `Signed in as ${user}`,
};
const nl = {
    openMenu: "Menu openen",
    mainMenu: "Hoofdmenu",
    expand: (title) => `${title} uitklappen`,
    collapse: (title) => `${title} inklappen`,
    darkTheme: "Donker thema",
    lightTheme: "Licht thema",
    account: (user) => `Ingelogd als ${user}`,
};
const de = {
    openMenu: "Menü öffnen",
    mainMenu: "Hauptmenü",
    expand: (title) => `${title} aufklappen`,
    collapse: (title) => `${title} zuklappen`,
    darkTheme: "Dunkles Design",
    lightTheme: "Helles Design",
    account: (user) => `Angemeldet als ${user}`,
};
export function messages(locale) {
    const own = { en, nl, de }[locale];
    return { ...own, signOut: common[locale].signOut, language: common[locale].language };
}
