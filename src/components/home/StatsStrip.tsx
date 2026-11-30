import type { CSSProperties } from "react";
import { homeText } from "@/content/i18n/home";
import type { Lang } from "@/lib/i18n";

/** Four headline figures between thin rules, as in the Figma design. */
export function StatsStrip({ lang = "en" }: { lang?: Lang }) {
  const stats = homeText[lang].stats;
  return (
    <section aria-label="At a glance" className="border-y border-forest/10 bg-ivory">
      <dl className="container-luxe grid grid-cols-2 gap-y-10 py-14 md:grid-cols-4 md:py-16">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className="reveal flex flex-col-reverse items-center text-center"
            style={{ "--reveal-delay": i * 0.15 } as CSSProperties}
          >
            <dt className="eyebrow mt-2 text-[0.62rem] tracking-[0.22em] text-forest/65">{s.label}</dt>
            <dd className="font-display text-[clamp(2.25rem,1.8rem+1.5vw,3rem)] leading-none text-emerald">{s.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
