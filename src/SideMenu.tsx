// The left menu: a tree of items and collapsible sections. Which sections are open is remembered;
// the ones that hold the current page open by themselves. Router-independent: pass renderLink.

import type { Locale } from "app-i18n-ts";
import { useEffect, useState, type ReactNode } from "react";

import { ChevronIcon } from "./icons.js";
import { messages } from "./messages.js";

export interface MenuNode {
  /** Unique in the menu; also the key under which "open" is remembered. */
  id: string;
  label: ReactNode;
  /** Plain-text name of a section, for its expand button. Default: label when it is a string. */
  title?: string;
  href?: string;
  icon?: ReactNode;
  /** This is the page on screen. */
  active?: boolean;
  children?: MenuNode[] | undefined;
}

export interface LinkProps {
  href: string;
  className: string;
  "aria-current": "page" | undefined;
  children: ReactNode;
}

export type RenderLink = (props: LinkProps) => ReactNode;

const plainLink: RenderLink = (props) => <a {...props} />;

export function containsActive(node: MenuNode): boolean {
  return Boolean(node.active) || (node.children?.some(containsActive) ?? false);
}

/** Ids of the sections on the way to the current page (the section itself included). */
export function openPath(nodes: readonly MenuNode[]): string[] {
  return nodes.flatMap((n) => (n.children && containsActive(n) ? [n.id, ...openPath(n.children)] : []));
}

function load(key: string): Set<string> {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
    return new Set(Array.isArray(raw) ? raw.filter((x): x is string => typeof x === "string") : []);
  } catch {
    return new Set();
  }
}

export interface SideMenuProps {
  locale: Locale;
  items: readonly MenuNode[];
  /** localStorage key, e.g. "infrastatus.menu". */
  storageKey: string;
  renderLink?: RenderLink;
}

export function SideMenu({ locale, items, storageKey, renderLink = plainLink }: SideMenuProps) {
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
    } catch {
      // Private mode or a full quota: the menu still works, it just forgets.
    }
  }, [open, storageKey]);

  const toggle = (id: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const content = (node: MenuNode) => (
    <>
      {node.icon && <span className="ui-menu-icon">{node.icon}</span>}
      <span>{node.label}</span>
    </>
  );

  const render = (node: MenuNode, level: number): ReactNode => {
    const current = node.active ? ("page" as const) : undefined;
    if (!node.children) {
      return (
        <li key={node.id}>
          {renderLink({
            href: node.href ?? "/",
            className: `ui-menu-item${node.active ? " is-active" : ""}`,
            "aria-current": current,
            children: content(node),
          })}
        </li>
      );
    }
    const isOpen = open.has(node.id);
    const title = node.title ?? (typeof node.label === "string" ? node.label : node.id);
    const parent = !node.active && containsActive(node);
    const listId = `ui-menu-${node.id}`;
    return (
      <li key={node.id} className="ui-menu-section">
        <div
          className={`ui-menu-row level-${level}${node.active ? " is-active" : ""}${parent ? " is-parent" : ""}`}
        >
          <button
            type="button"
            className="ui-menu-chevron"
            aria-expanded={isOpen}
            aria-controls={isOpen ? listId : undefined}
            aria-label={isOpen ? m.collapse(title) : m.expand(title)}
            onClick={() => toggle(node.id)}
          >
            <ChevronIcon />
          </button>
          {node.href ? (
            renderLink({ href: node.href, className: "ui-menu-link", "aria-current": current, children: content(node) })
          ) : (
            <button type="button" className="ui-menu-link" onClick={() => toggle(node.id)}>
              {content(node)}
            </button>
          )}
        </div>
        {isOpen && (
          <ul className="ui-menu-list" id={listId}>
            {node.children.map((c) => render(c, level + 1))}
          </ul>
        )}
      </li>
    );
  };

  return (
    <nav className="ui-menu" aria-label={m.mainMenu}>
      <ul className="ui-menu-list">{items.map((n) => render(n, 1))}</ul>
    </nav>
  );
}
