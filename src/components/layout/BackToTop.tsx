"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { whatsappHref } from "@/lib/settings";
import { useSettings } from "@/context/SettingsContext";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";

const R = 22;
const C = 2 * Math.PI * R;

/**
 * Floating buttons in the bottom-right corner:
 * - a WhatsApp chat button on tablets and computers (phones already have WhatsApp in the bottom bar),
 *   shown once a number is set in /admin → Settings;
 * - a round "back to top" button that appears after the first screen, with a gold ring that fills as the page scrolls.
 * Both sit above the phone shop bar and the product buy bar.
 */
export function BackToTop() {
  const pathname = usePathname();
  const wa = whatsappHref(
    useSettings(),
    "Hello Matrutva Wellness, I have a question.",
  );
  const [show, setShow] = useState(false);
  const ring = useRef<SVGCircleElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      ring.current?.setAttribute(
        "stroke-dashoffset",
        String(C * (1 - progress)),
      );
      setShow(window.scrollY > window.innerHeight * 0.6);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  if (pathname.startsWith("/admin") || pathname.startsWith("/checkout"))
    return null;
  const raised = pathname.startsWith("/shop/");

  return (
    <div
      className={cn(
        "pointer-events-none fixed right-4 z-40 flex flex-col items-center gap-3 sm:right-6",
        raised ? "bottom-24 md:bottom-28" : "bottom-20 md:bottom-6",
      )}
    >
      <button
        type="button"
        aria-label="Back to top"
        tabIndex={show ? 0 : -1}
        aria-hidden={!show}
        onClick={() => {
          const reduce = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
          ).matches;
          window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
          document.getElementById("main")?.focus({ preventScroll: true });
        }}
        className={cn(
          "group relative grid size-14 place-items-center rounded-full bg-emerald text-ivory shadow-lift transition-all duration-500 ease-luxe hover:-translate-y-1 hover:bg-forest sm:right-6",
          show
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "translate-y-4 opacity-0",
        )}
      >
        <svg
          viewBox="0 0 56 56"
          aria-hidden
          className="absolute inset-0 size-full -rotate-90"
        >
          <circle
            cx="28"
            cy="28"
            r={R}
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.2"
            strokeWidth="2"
          />
          <circle
            ref={ring}
            cx="28"
            cy="28"
            r={R}
            fill="none"
            stroke="var(--color-gold)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray={C}
            strokeDashoffset={C}
          />
        </svg>
        <ArrowUp
          className="relative size-5 transition-transform duration-300 group-hover:-translate-y-0.5"
          strokeWidth={1.75}
        />
      </button>
      {wa && (
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          className="pointer-events-auto hidden size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lift transition-transform duration-300 ease-luxe hover:-translate-y-1 md:grid"
        >
          <WhatsAppIcon className="size-7" />
        </a>
      )}
    </div>
  );
}
