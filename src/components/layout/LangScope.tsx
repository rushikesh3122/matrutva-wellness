"use client";

import type { ReactNode } from "react";
import { useLang } from "@/hooks/useLang";
import { htmlLang } from "@/lib/i18n";

/**
 * Marks everything on /mr and /hi pages (header, footer, page) with the right language, so screen
 * readers pronounce it correctly and Devanagari gets its own typography (see :lang rules in globals.css).
 * `display: contents` keeps the page layout unchanged.
 */
export function LangScope({ children }: { children: ReactNode }) {
  const lang = useLang();
  return (
    <div className="contents" lang={lang === "en" ? undefined : htmlLang(lang)}>
      {children}
    </div>
  );
}
