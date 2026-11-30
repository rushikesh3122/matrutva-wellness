import { FaqSection, HeroSection, InsideSection, OrderCta, ProductStory, PromiseSection, ReviewsSection, RitualSection, StatsStrip } from "@/components/home";
import { getReviews } from "@/lib/live-reviews";
import { getLiveProducts } from "@/lib/live-products";
import { localizeProduct } from "@/content/i18n/products";
import { htmlLang, type Lang } from "@/lib/i18n";

/** The home page in any language (/, /mr, /hi), focused on our one product: Spirulina Capsules. */
export async function HomePage({ lang = "en" }: { lang?: Lang }) {
  const [[live], reviews] = await Promise.all([getLiveProducts(), getReviews()]);
  const spirulina = localizeProduct(live, lang);
  return (
    <div lang={lang === "en" ? undefined : htmlLang(lang)}>
      <HeroSection lang={lang} />
      <StatsStrip lang={lang} />
      <div id="products" className="scroll-mt-20">
        <ProductStory product={spirulina} lang={lang} />
      </div>
      <InsideSection product={spirulina} lang={lang} />
      <PromiseSection lang={lang} />
      <RitualSection lang={lang} />
      <ReviewsSection reviews={reviews} lang={lang} />
      {spirulina.faq && <FaqSection items={spirulina.faq} lang={lang} />}
      <OrderCta lang={lang} />
    </div>
  );
}
