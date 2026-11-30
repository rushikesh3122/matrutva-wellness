import { homeText } from "@/content/i18n/home";
import { ui } from "@/content/i18n/ui";
import type { Lang } from "@/lib/i18n";
import type { Product } from "@/types/product";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { LabelDetails } from "@/components/product/LabelDetails";

/** "What's inside": the label, in plain words. */
export function InsideSection({ product, lang = "en" }: { product: Product; lang?: Lang }) {
  const inside = homeText[lang].inside;
  if (!product.label) return null;
  return (
    <section aria-labelledby="inside-title" className="border-b border-forest/10 bg-ivory">
      <div className="container-luxe py-14 md:py-20">
        <SectionTitle id="inside-title" eyebrow={inside.eyebrow} title={inside.title} description={inside.description} />
        <Reveal className="mx-auto mt-14 max-w-5xl">
          <LabelDetails label={product.label} lang={lang} />
          <p className="mt-5 text-center text-sm text-forest/70">{ui[lang].product.labelNote}</p>
        </Reveal>
      </div>
    </section>
  );
}
