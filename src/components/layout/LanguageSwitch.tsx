"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { languages, langFromPath, switchPath } from "@/lib/i18n";
import { ui } from "@/content/i18n/ui";
import { cn } from "@/lib/utils";

/** EN · मरा · हिं switch. Keeps you on the same page when it exists in that language, otherwise opens its home page. */
export function LanguageSwitch({ className, onNavigate }: { className?: string; onNavigate?: () => void }) {
  const pathname = usePathname() ?? "/";
  const current = langFromPath(pathname);
  return (
    <nav aria-label={ui[current].language} className={className}>
      <ul className="flex items-center gap-1 font-mono text-xs tracking-[0.12em]">
        {languages.map((l) => {
          const active = l.code === current;
          return (
            <li key={l.code}>
              <Link
                href={switchPath(pathname, l.code)}
                hrefLang={l.html}
                lang={l.html}
                onClick={onNavigate}
                aria-current={active ? "page" : undefined}
                aria-label={`${l.short} (${l.label})`}
                className={cn(
                  "grid h-8 min-w-8 place-items-center rounded-full px-2 transition-colors",
                  active ? "bg-emerald text-ivory" : "text-forest/70 hover:bg-emerald/5 hover:text-emerald",
                )}
              >
                {l.short}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
