import type { CSSProperties } from "react";
import { Leaf, PeacockFeather } from "@/components/brand/Botanicals";

/**
 * Leaves that drift down the edges of the screen and a peacock feather that sways as the page scrolls,
 * plus a thin gold reading-progress line under the header.
 *
 * CSS only (scroll-driven animations), so it adds no JavaScript. Browsers without support, and anyone
 * who prefers reduced motion, simply don't see it. See `.scroll-decor` in globals.css.
 */
const leaves: {
  side: "left" | "right";
  top: string;
  size: string;
  tone: "leaf" | "teal" | "emerald" | "gold";
  spin: string;
  drift: string;
}[] = [
  {
    side: "left",
    top: "18%",
    size: "2.6rem",
    tone: "leaf",
    spin: "200deg",
    drift: "38vh",
  },
  {
    side: "right",
    top: "8%",
    size: "2rem",
    tone: "teal",
    spin: "-160deg",
    drift: "52vh",
  },
  {
    side: "left",
    top: "58%",
    size: "1.6rem",
    tone: "gold",
    spin: "-220deg",
    drift: "30vh",
  },
  {
    side: "right",
    top: "64%",
    size: "2.3rem",
    tone: "emerald",
    spin: "180deg",
    drift: "26vh",
  },
];

export function ScrollDecor() {
  return (
    <>
      <div
        aria-hidden
        className="scroll-decor scroll-progress pointer-events-none fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-gradient-to-r from-gold-dark via-gold-light to-gold"
      />
      <div
        aria-hidden
        className="scroll-decor pointer-events-none fixed inset-0 z-30 overflow-hidden"
      >
        {leaves.map((l, i) => (
          <div
            key={i}
            className="scroll-leaf absolute"
            style={
              {
                top: l.top,
                [l.side]: "-0.6rem",
                width: l.size,
                "--leaf-spin": l.spin,
                "--leaf-drift": l.drift,
                "--leaf-sway": l.side === "left" ? "2.5rem" : "-2.5rem",
              } as CSSProperties
            }
          >
            <Leaf tone={l.tone} className="w-full opacity-70" />
          </div>
        ))}
        <div className="scroll-feather absolute -right-6 bottom-[8%] hidden w-20 sm:block lg:w-24">
          <PeacockFeather className="w-full opacity-60" />
        </div>
      </div>
    </>
  );
}
