"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";

const R = 22;
const C = 2 * Math.PI * R;

/**
 * Round "back to top" button in the bottom-right corner. It appears after the first screen,
 * and its gold ring fills as the page scrolls. Sits above the phone shop bar and the product buy bar.
 */
export function BackToTop() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);
  const ring = useRef<SVGCircleElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      ring.current?.setAttribute("stroke-dashoffset", String(C * (1 - progress)));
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

  if (pathname.startsWith("/admin") || pathname.startsWith("/checkout")) return null;
  const raised = pathname.startsWith("/shop/");

  return (
    <button
      type="button"
      aria-label="Back to top"
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
      onClick={() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
        document.getElementById("main")?.focus({ preventScroll: true });
      }}
      className={cn(
        "group fixed right-4 z-40 grid size-14 place-items-center rounded-full bg-emerald text-ivory shadow-lift transition-all duration-500 ease-luxe hover:-translate-y-1 hover:bg-forest sm:right-6",
        raised ? "bottom-24 md:bottom-28" : "bottom-20 md:bottom-6",
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      <svg viewBox="0 0 56 56" aria-hidden className="absolute inset-0 size-full -rotate-90">
        <circle cx="28" cy="28" r={R} fill="none" stroke="currentColor" strokeOpacity="0.2" strokeWidth="2" />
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
      <ArrowUp className="relative size-5 transition-transform duration-300 group-hover:-translate-y-0.5" strokeWidth={1.75} />
    </button>
  );
}
