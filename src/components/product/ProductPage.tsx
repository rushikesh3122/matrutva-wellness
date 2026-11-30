import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getLiveProduct } from "@/lib/live-products";
import { siteConfig } from "@/lib/site";
import { BuyNowButton } from "@/components/product/BuyNowButton";
import { formatPrice } from "@/lib/utils";
import { ProductGallery } from "@/components/product/ProductGallery";
import { AddToCart } from "@/components/product/AddToCart";
import { StickyBuyBar } from "@/components/product/StickyBuyBar";
import { ComingSoonBadge, NotifyMeLink, WhenOpen } from "@/components/product/ComingSoon";
import { WaitlistForm } from "@/components/product/WaitlistForm";
import { LabelDetails } from "@/components/product/LabelDetails";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { FaqList } from "@/components/ui/FaqList";
import { PromiseSection, ReviewsSection, RitualSection } from "@/components/home";
import { getReviews } from "@/lib/live-reviews";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteUrl } from "@/lib/seo";

import { ui } from "@/content/i18n/ui";
import { localizeProduct } from "@/content/i18n/products";
import { htmlLang, localHref, type Lang } from "@/lib/i18n";

/** A product page in any language (/shop/x, /mr/shop/x, /hi/shop/x). */
export async function ProductPage({ params, lang = "en" }: { params: Promise<{ slug: string }>; lang?: Lang }) {
  const { slug } = await params;
  const [live, allReviews] = await Promise.all([getLiveProduct(slug), getReviews()]);
  if (!live) notFound();
  const product = localizeProduct(live, lang);
  const t = ui[lang].product;
  const nav = ui[lang].nav;
  const home = localHref(lang, "/");
  const reviews = allReviews.filter((r) => !r.product_slug || r.product_slug === product.slug);
  const price = product.price ? formatPrice(product.price) : null;

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${siteConfig.name} ${product.name}`,
    inLanguage: htmlLang(lang),
    description: product.description,
    image: product.images.map((i) => (i.src.startsWith("http") ? i.src : `${siteUrl}${i.src}`)),
    brand: { "@type": "Brand", name: siteConfig.name },
    ...(product.price
      ? {
          offers: {
            "@type": "Offer",
            price: product.price,
            priceCurrency: "INR",
            availability: product.inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
            url: `${siteUrl}${localHref(lang, `/shop/${product.slug}`)}`,
          },
        }
      : {}),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: nav.Home, item: `${siteUrl}${home}` },
      { "@type": "ListItem", position: 2, name: nav.Shop, item: `${siteUrl}/shop` },
      { "@type": "ListItem", position: 3, name: product.name, item: `${siteUrl}${localHref(lang, `/shop/${product.slug}`)}` },
    ],
  };

  return (
    <>
      <div lang={lang === "en" ? undefined : htmlLang(lang)}>
      <section className="bg-ivory">
        <div className="container-luxe grid gap-12 pt-8 pb-20 md:pt-12 lg:grid-cols-[1fr_1fr] lg:gap-20 lg:pb-28">
          <ProductGallery images={product.images} />

          <div className="lg:pt-6">
            <nav aria-label={t.breadcrumb} className="text-xs text-forest/70">
              <ol className="flex flex-wrap items-center gap-x-2">
                <li>
                  <Link href={home} className="inline-block py-1 hover:text-emerald">
                    {nav.Home}
                  </Link>
                </li>
                <li aria-hidden>›</li>
                <li>
                  <Link href="/shop" className="inline-block py-1 hover:text-emerald">
                    {nav.Shop}
                  </Link>
                </li>
                <li aria-hidden>›</li>
                <li aria-current="page" className="text-emerald">
                  {product.name}
                </li>
              </ol>
            </nav>
            {product.eyebrow && <p className="eyebrow mt-8 text-teal-deep">{product.eyebrow}</p>}
            <h1 className="mt-4 font-display text-[clamp(2.5rem,1.6rem+3vw,4rem)] leading-[1.08] tracking-[-0.02em] text-emerald">
              {product.name}
            </h1>
            {product.headline && <p className="mt-3 font-display text-2xl font-light text-teal">{product.headline}</p>}
            <p className="mt-6 max-w-md text-lg leading-[1.625] text-forest/70">{product.description}</p>

            <div className="mt-8 flex flex-wrap items-baseline gap-x-4 gap-y-2">
              <span className="font-display text-4xl text-emerald">{price ?? t.priceSoon}</span>
              {product.mrp && product.price && product.mrp > product.price && (
                <>
                  <span className="text-lg text-forest/75 line-through">
                    <span className="sr-only">MRP </span>
                    {formatPrice(product.mrp)}
                  </span>
                  <span className="rounded-full bg-gold/25 px-2.5 py-0.5 text-xs font-medium text-gold-deep">
                    {t.save(Math.round((1 - product.price / product.mrp) * 100))}
                  </span>
                </>
              )}
              <span className="eyebrow text-[0.62rem] text-forest/65">{product.quantity}</span>
              <ComingSoonBadge className="self-center" />
            </div>
            {price && <p className="mt-1 text-sm text-forest/65">{t.inclTaxes}</p>}
            {!product.inStock && <p className="mt-3 font-medium text-terracotta-deep">{t.outOfStock}</p>}

            {product.facts && (
              <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-6 border-y border-forest/10 py-6">
                {product.facts.map((f) => (
                  <div key={f.label} className="flex flex-col-reverse">
                    <dt className="eyebrow mt-1 text-[0.58rem] leading-4 tracking-[0.2em] text-forest/65">{f.label}</dt>
                    <dd className="font-display text-3xl leading-9 text-emerald">{f.value}</dd>
                  </div>
                ))}
              </dl>
            )}

            <div id="buy-box" className="mt-10 flex flex-col gap-4">
              <WhenOpen
                fallback={
                  <>
                    <p className="font-medium text-emerald">{t.launching}</p>
                    <WaitlistForm productSlug={product.slug} />
                    <NotifyMeLink
                      productName={product.name}
                      className="inline-flex items-center gap-2 self-start text-sm font-medium text-teal-deep underline-offset-4 hover:underline"
                    >
                      {t.orMessage}
                    </NotifyMeLink>
                  </>
                }
              >
              <BuyNowButton
                product={product}
                className="inline-flex h-14 w-full items-center justify-center gap-3 rounded-full bg-teal-deep px-8 font-medium text-ivory transition-colors hover:bg-emerald disabled:opacity-50 sm:w-auto sm:self-start"
              >
                {price ? `${t.buyNow} · ${price}` : t.buyNow}
              </BuyNowButton>
              <AddToCart product={product} />
              </WhenOpen>
            </div>
            <p className="mt-6 text-sm text-forest/65">{t.paymentNote}</p>
          </div>
        </div>
      </section>

      {product.label && (
        <section aria-labelledby="label-title" className="border-t border-forest/10 bg-ivory">
          <div className="container-luxe py-24 md:py-28">
            <SectionTitle id="label-title" eyebrow={t.onTheLabel} title={t.labelTitle} />
            <div className="mx-auto mt-14 max-w-5xl">
              <LabelDetails label={product.label} lang={lang} />
              <p className="mt-5 text-center text-sm text-forest/70">{t.labelNote}</p>
            </div>
          </div>
        </section>
      )}

      <PromiseSection lang={lang} />
      <RitualSection lang={lang} />
      <ReviewsSection reviews={reviews} lang={lang} />

      {product.faq && (
        <section aria-labelledby="product-faq-title" className="bg-ivory">
          <div className="container-luxe pb-24 md:pb-32">
            <SectionTitle id="product-faq-title" eyebrow={t.questions} title={t.goodToKnow} />
            <div className="mx-auto mt-12 max-w-3xl">
              <FaqList items={product.faq} />
            </div>
          </div>
        </section>
      )}

      <JsonLd data={productJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      <StickyBuyBar product={product} />
      </div>
    </>
  );
}

/** Reads the URL param inside Suspense so the page shell can be prefetched for instant navigation. */
export function ProductRoute({ params, lang = "en" }: { params: Promise<{ slug: string }>; lang?: Lang }) {
  return (
    <Suspense fallback={<div aria-hidden className="bg-ivory"><div className="container-luxe grid gap-12 pt-8 pb-20 md:pt-12 lg:grid-cols-2 lg:gap-20"><div className="aspect-[4/5] animate-pulse rounded-figure bg-sage/60" /><div className="space-y-6 lg:pt-6"><div className="h-4 w-40 rounded bg-sage/60" /><div className="h-14 w-3/4 rounded bg-sage/60" /><div className="h-24 rounded bg-sage/50" /></div></div></div>}>
      <ProductPage params={params} lang={lang} />
    </Suspense>
  );
}
