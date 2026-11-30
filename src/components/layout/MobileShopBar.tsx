"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, ShoppingBag, Store } from "lucide-react";
import { whatsappHref } from "@/lib/settings";
import { useSettings } from "@/context/SettingsContext";
import { useCart } from "@/context/CartContext";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";
import { cn } from "@/lib/utils";
import { basePath, langFromPath } from "@/lib/i18n";
import { ui } from "@/content/i18n/ui";

/**
 * Sticky bottom bar on phones: Shop, Cart and a contact shortcut.
 * Shows WhatsApp once a number is set in /admin → Settings, otherwise the Contact page.
 */
export function MobileShopBar() {
  const fullPath = usePathname() ?? "/";
  const pathname = basePath(fullPath);
  const t = ui[langFromPath(fullPath)];
  const { count } = useCart();
  const wa = whatsappHref(useSettings());
  // Product pages show their own sticky "Add to cart" bar; the checkout steps need no shop shortcuts.
  if (pathname.startsWith("/shop/") || pathname === "/cart" || pathname.startsWith("/checkout") || pathname.startsWith("/admin")) return null;

  const items = [
    { href: "/shop", label: t.nav.Shop, icon: <Store className="size-5" strokeWidth={1.5} /> },
    {
      href: "/cart",
      label: count > 0 ? `${t.cart} (${count})` : t.cart,
      icon: <ShoppingBag className="size-5" strokeWidth={1.5} />,
    },
    wa
      ? { href: wa, label: t.whatsapp, icon: <WhatsAppIcon className="size-5" />, external: true }
      : { href: "/contact", label: t.nav.Contact, icon: <Mail className="size-5" strokeWidth={1.5} /> },
  ];

  return (
    <>
      <div aria-hidden className="h-16 md:hidden" />
      <nav
        aria-label="Quick shop"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-gold/30 bg-emerald/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
      >
        <ul className="grid h-16 grid-cols-3">
          {items.map((item) => {
            const active = !("external" in item) && pathname.startsWith(item.href);
            return (
              <li key={item.label}>
                <Link
                  href={item.href}
                  {...("external" in item ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex h-full flex-col items-center justify-center gap-1 font-mono text-[0.62rem] tracking-[0.18em] uppercase transition-colors",
                    active ? "text-gold-light" : "text-ivory/90 hover:text-gold-light",
                  )}
                >
                  <span aria-hidden>{item.icon}</span>
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
