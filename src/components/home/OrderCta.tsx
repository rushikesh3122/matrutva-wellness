import Link from "next/link";
import { homeText } from "@/content/i18n/home";
import { localHref, type Lang } from "@/lib/i18n";
import { Reveal } from "@/components/ui/Reveal";
import { WhenOpen } from "@/components/product/ComingSoon";
import { WaitlistForm } from "@/components/product/WaitlistForm";

/** "Naturally yours." Closing order prompt on teal. */
export function OrderCta({ lang = "en" }: { lang?: Lang }) {
  const orderCta = homeText[lang].orderCta;
  return (
    <section aria-labelledby="order-title" className="bg-teal-deep text-ivory">
      <Reveal className="mx-auto max-w-[42rem] px-6 py-16 text-center sm:px-10 md:py-24">
        <h2 id="order-title" className="font-display text-[clamp(2.75rem,1.8rem+3.2vw,4.1rem)] leading-none font-light tracking-[-0.02em] text-ivory">
          {orderCta.title}
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-7 text-ivory/85">{orderCta.description}</p>
        <WhenOpen
          fallback={
            <div id="waitlist" className="mx-auto mt-10 max-w-xl scroll-mt-24 text-left">
              <p className="eyebrow mb-4 text-center text-gold-light">{orderCta.waitlist}</p>
              <WaitlistForm tone="dark" />
            </div>
          }
        >
          <Link
            href={localHref(lang, "/shop/spirulina-capsules")}
            className="mt-10 inline-flex h-14 items-center gap-3 rounded-full bg-ivory px-8 font-medium text-emerald transition-colors hover:bg-white"
          >
            {orderCta.cta}
          </Link>
        </WhenOpen>
      </Reveal>
    </section>
  );
}
