import { LOCALES } from "app-i18n-ts";
import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, test } from "vitest";

import { AppLayout, Flag, SideMenu, initials, nextcloudAvatar, openPath, themeCookie, themeFromCookie, type MenuNode } from "../src/index.js";

const items: MenuNode[] = [
  {
    id: "infra",
    label: "Infrastructure",
    href: "/infra",
    children: [
      { id: "net", label: "Network", href: "/net" },
      { id: "schemas", label: "Diagrams", children: [{ id: "flow", label: "Flow", href: "/infra?v=flow", active: true }] },
    ],
  },
  { id: "apps", label: "Apps", href: "/apps", children: [{ id: "all", label: "All", href: "/apps" }] },
];

describe("menu", () => {
  test("opens the sections that hold the current page", () => {
    expect(openPath(items)).toEqual(["infra", "schemas"]);
  });

  test("renders the open path and marks the current page", () => {
    const html = renderToStaticMarkup(<SideMenu locale="en" items={items} storageKey="x" />);
    expect(html).toContain('aria-current="page"');
    expect(html).toContain("Collapse Diagrams");
    expect(html).toContain("Expand Apps");
    expect(html).not.toContain(">All<");
  });
});

describe("layout", () => {
  const bar = { appName: "Demo", onLocaleChange: () => {}, onSignOut: () => {} };

  test("has menu button, name, theme, flag and picture", () => {
    const html = renderToStaticMarkup(
      <AppLayout {...bar} locale="nl" user={{ id: "erwin", avatarUrl: nextcloudAvatar("erwin") }} menu={<div />}>
        page
      </AppLayout>,
    );
    for (const text of ["Menu openen", "Demo", "Donker thema", "Taal: Nederlands", "Ingelogd als erwin", "/api/auth/avatar?u=erwin"]) {
      expect(html).toContain(text);
    }
  });

  test("without menu and user: no menu button, no account", () => {
    const html = renderToStaticMarkup(
      <AppLayout {...bar} locale="de">
        page
      </AppLayout>,
    );
    expect(html).not.toContain("Menü öffnen");
    expect(html).not.toContain("ui-avatar");
    expect(html).toContain("Sprache: Deutsch");
  });

  test("every language has a flag", () => {
    for (const locale of LOCALES) expect(renderToStaticMarkup(<Flag locale={locale} />)).toContain("<path");
  });
});

describe("helpers", () => {
  test("initials", () => {
    expect(initials("erwin")).toBe("ER");
    expect(initials("Jan de Vries")).toBe("JV");
    expect(initials("")).toBe("?");
  });

  test("the avatar URL escapes the user id", () => {
    expect(nextcloudAvatar("a b&c")).toBe("/api/auth/avatar?u=a%20b%26c");
  });

  test("theme cookie: only light and dark count", () => {
    expect(themeFromCookie("lang=nl; theme=dark")).toBe("dark");
    expect(themeFromCookie("theme=purple")).toBeUndefined();
    expect(themeFromCookie("apptheme=dark")).toBeUndefined();
    expect(themeCookie("light", { domain: "cifera.nl", secure: true })).toBe(
      "theme=light; Path=/; Max-Age=31536000; SameSite=Lax; Domain=cifera.nl; Secure",
    );
  });

  test("theme-boot.js reads the cookie the same way", () => {
    const boot = readFileSync(new URL("../theme-boot.js", import.meta.url), "utf8");
    expect(boot).toContain("/(?:^|;\\s*)theme=(light|dark)(?:;|$)/");
  });
});
