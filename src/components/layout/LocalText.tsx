"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { useLang } from "@/hooks/useLang";
import { navLabel, ui } from "@/content/i18n/ui";
import { localHref } from "@/lib/i18n";

/**
 * Small helpers so server components shared by every page (like the footer) can show text in the
 * page's language. The language comes from the URL (/mr, /hi).
 */
export function NavText({ label }: { label: string }) {
  return <>{navLabel(useLang(), label)}</>;
}

export function FooterText({ k }: { k: Exclude<keyof (typeof ui)["en"]["footer"], never> }) {
  return <>{ui[useLang()].footer[k]}</>;
}

export function ShopNowText() {
  return <>{ui[useLang()].shopNow}</>;
}

/** A link that stays in the current language when the target page is translated. */
export function LocalLink({ href, ...props }: ComponentProps<typeof Link> & { href: string }) {
  return <Link href={localHref(useLang(), href)} {...props} />;
}
