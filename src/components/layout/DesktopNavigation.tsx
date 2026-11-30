"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { mainNav, type NavItem } from "@/lib/site";
import { cn, isActivePath } from "@/lib/utils";

/** Desktop navigation in DM Mono capitals, as in the Figma design. The current page keeps a gold underline. */
export function DesktopNavigation({ items = mainNav, className }: { items?: NavItem[]; className?: string }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Main" className={className}>
      <ul className="flex items-center gap-8 xl:gap-10">
        {items.map((item) => {
          const active = isActivePath(pathname, item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "nav-underline font-mono text-sm tracking-[0.18em] uppercase transition-colors duration-300 hover:text-emerald",
                  active ? "text-emerald" : "text-forest/70",
                )}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
