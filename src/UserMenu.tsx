// Top right: the user's picture (initials without one) with sign out and the app's own extras.

import type { Locale } from "app-i18n-ts";
import { useEffect, useState, type ReactNode } from "react";

import { messages } from "./messages.js";
import { usePopover } from "./popover.js";

export interface User {
  id: string;
  /** Shown instead of the id when the app knows it. */
  name?: string | undefined;
  /** Same-origin picture, e.g. nextcloudAvatar(id); none = initials. */
  avatarUrl?: string | undefined;
}

/** The picture route of nextcloud-login-ts. The id in the query keeps a browser from showing the
 *  previous user's cached picture. */
export function nextcloudAvatar(userId: string, routePrefix = "/api/auth"): string {
  return `${routePrefix}/avatar?u=${encodeURIComponent(userId)}`;
}

export function initials(name: string): string {
  const words = name.split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  const letters = words.length > 1 ? `${words[0]![0]}${words.at(-1)![0]}` : (words[0] ?? "").slice(0, 2);
  return letters.toUpperCase() || "?";
}

export interface UserMenuProps {
  locale: Locale;
  user: User;
  onSignOut: () => void;
  /** Extra entries above "Sign out": settings, push notifications. */
  children?: ReactNode;
}

export function UserMenu({ locale, user, onSignOut, children }: UserMenuProps) {
  const { open, toggle, close, ref } = usePopover();
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [user.avatarUrl]);

  const m = messages(locale);
  const name = user.name ?? user.id;
  const label = m.account(name);

  return (
    <div className="ui-popover" ref={ref}>
      <button type="button" className="ui-avatar" aria-expanded={open} aria-label={label} title={label} onClick={toggle}>
        {user.avatarUrl && !failed ? (
          <img src={user.avatarUrl} alt="" width="36" height="36" onError={() => setFailed(true)} />
        ) : (
          <span aria-hidden="true">{initials(name)}</span>
        )}
      </button>
      {open && (
        <div
          className="ui-panel ui-panel-user"
          onClick={(e) => {
            // A link to another page closes the menu; a switch like push notifications does not.
            if ((e.target as HTMLElement).closest("a")) close();
          }}
        >
          <div className="ui-panel-title">{label}</div>
          {children}
          <button type="button" className="ui-option" onClick={onSignOut}>
            {m.signOut}
          </button>
        </div>
      )}
    </div>
  );
}
