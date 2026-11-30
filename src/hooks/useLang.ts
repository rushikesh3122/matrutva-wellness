"use client";

import { usePathname } from "next/navigation";
import { langFromPath, type Lang } from "@/lib/i18n";
import { ui } from "@/content/i18n/ui";

/** The current page's language, from the URL. */
export function useLang(): Lang {
  return langFromPath(usePathname() ?? "/");
}

/** Interface text in the current page's language. */
export function useUi() {
  return ui[useLang()];
}
