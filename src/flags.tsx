// National flags as inline SVG: flag emoji show as two letters on Windows.

import type { Locale } from "app-i18n-ts";
import type { ReactNode } from "react";

const FLAGS: Readonly<Record<Locale, ReactNode>> = {
  // English: the Union Jack (the app formats as en-GB).
  en: (
    <>
      <path fill="#012169" d="M0 0h60v40H0z" />
      <path stroke="#fff" strokeWidth="8" d="m0 0 60 40M60 0 0 40" />
      <path stroke="#c8102e" strokeWidth="3" d="m0 0 60 40M60 0 0 40" />
      <path stroke="#fff" strokeWidth="13" d="M30 0v40M0 20h60" />
      <path stroke="#c8102e" strokeWidth="8" d="M30 0v40M0 20h60" />
    </>
  ),
  nl: (
    <>
      <path fill="#ae1c28" d="M0 0h60v13.34H0z" />
      <path fill="#fff" d="M0 13.33h60v13.34H0z" />
      <path fill="#21468b" d="M0 26.66h60V40H0z" />
    </>
  ),
  de: (
    <>
      <path fill="#000" d="M0 0h60v13.34H0z" />
      <path fill="#d00" d="M0 13.33h60v13.34H0z" />
      <path fill="#ffce00" d="M0 26.66h60V40H0z" />
    </>
  ),
};

export function Flag({ locale }: { locale: Locale }) {
  return (
    <svg className="ui-flag" width="24" height="16" viewBox="0 0 60 40" aria-hidden="true">
      {FLAGS[locale]}
    </svg>
  );
}
