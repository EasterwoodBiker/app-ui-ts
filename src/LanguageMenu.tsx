// The language picker: the chosen language's flag; the list shows flag and name.

import { LOCALE_NAMES, LOCALES, type Locale } from "app-i18n-ts";

import { Flag } from "./flags.js";
import { messages } from "./messages.js";
import { usePopover } from "./popover.js";

export function LanguageMenu({ locale, onChange }: { locale: Locale; onChange: (locale: Locale) => void }) {
  const { open, toggle, close, ref } = usePopover();
  const label = `${messages(locale).language}: ${LOCALE_NAMES[locale]}`;

  return (
    <div className="ui-popover" ref={ref}>
      <button type="button" className="ui-button" aria-expanded={open} aria-label={label} title={label} onClick={toggle}>
        <Flag locale={locale} />
      </button>
      {open && (
        <ul className="ui-panel">
          {LOCALES.map((l) => (
            <li key={l}>
              <button
                type="button"
                className="ui-option"
                lang={l}
                aria-current={l === locale ? "true" : undefined}
                onClick={() => {
                  onChange(l);
                  close();
                }}
              >
                <Flag locale={l} />
                {LOCALE_NAMES[l]}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
