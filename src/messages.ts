// The bar's own texts, so an app does not have to translate them. Sign out and Language come from
// app-i18n-ts.

import { common, type Locale, type Shape } from "app-i18n-ts";

const en = {
  openMenu: "Open menu",
  mainMenu: "Main menu",
  expand: (title: string) => `Expand ${title}`,
  collapse: (title: string) => `Collapse ${title}`,
  darkTheme: "Dark theme",
  lightTheme: "Light theme",
  account: (user: string) => `Signed in as ${user}`,
};

const nl = {
  openMenu: "Menu openen",
  mainMenu: "Hoofdmenu",
  expand: (title: string) => `${title} uitklappen`,
  collapse: (title: string) => `${title} inklappen`,
  darkTheme: "Donker thema",
  lightTheme: "Licht thema",
  account: (user: string) => `Ingelogd als ${user}`,
} satisfies Shape<typeof en>;

const de = {
  openMenu: "Menü öffnen",
  mainMenu: "Hauptmenü",
  expand: (title: string) => `${title} aufklappen`,
  collapse: (title: string) => `${title} zuklappen`,
  darkTheme: "Dunkles Design",
  lightTheme: "Helles Design",
  account: (user: string) => `Angemeldet als ${user}`,
} satisfies Shape<typeof en>;

export function messages(locale: Locale) {
  const own = { en, nl, de }[locale];
  return { ...own, signOut: common[locale].signOut, language: common[locale].language };
}
