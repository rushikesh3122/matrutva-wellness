/**
 * Languages. English is the main site; the home page and product pages also have Marathi (/mr) and
 * Hindi (/hi) versions. Every other page stays in English. Text lives in src/content/i18n/.
 */
export type Lang = "en" | "mr" | "hi";

export const languages: { code: Lang; label: string; short: string; html: string }[] = [
  { code: "en", label: "English", short: "EN", html: "en-IN" },
  { code: "mr", label: "मराठी", short: "मरा", html: "mr" },
  { code: "hi", label: "हिन्दी", short: "हिं", html: "hi" },
];

export const htmlLang = (lang: Lang) => languages.find((l) => l.code === lang)!.html;

/** The language of a URL: /mr… is Marathi, /hi… is Hindi, everything else English. */
export function langFromPath(pathname: string): Lang {
  if (pathname === "/mr" || pathname.startsWith("/mr/")) return "mr";
  if (pathname === "/hi" || pathname.startsWith("/hi/")) return "hi";
  return "en";
}

/** Strips the /mr or /hi prefix. */
export const basePath = (pathname: string) => pathname.replace(/^\/(mr|hi)(?=\/|$)/, "") || "/";

/** True for the pages that exist in every language: the home page and product pages. */
export const isTranslated = (href: string) => {
  const p = basePath(href.split("#")[0]);
  return p === "/" || /^\/shop\/[^/]+$/.test(p);
};

/** A link inside a translated page: stays in that language when the target page is translated. */
export function localHref(lang: Lang, href: string): string {
  if (lang === "en" || !isTranslated(href)) return href;
  const [path, hash] = href.split("#");
  return `/${lang}${path === "/" ? "" : path}${hash ? `#${hash}` : ""}`;
}

/** Where the language switch goes: the same page in the other language, or that language's home page. */
export function switchPath(pathname: string, to: Lang): string {
  const base = basePath(pathname);
  if (!isTranslated(base)) return to === "en" ? "/" : `/${to}`;
  return to === "en" ? base : `/${to}${base === "/" ? "" : base}`;
}

/** hreflang alternates for a translated page, e.g. alternatesFor("/shop/x"). */
export function alternatesFor(path: string, lang: Lang) {
  const at = (l: Lang) => (l === "en" ? path : `/${l}${path === "/" ? "" : path}`);
  return {
    canonical: at(lang),
    languages: { "en-IN": at("en"), mr: at("mr"), hi: at("hi"), "x-default": at("en") },
  };
}
