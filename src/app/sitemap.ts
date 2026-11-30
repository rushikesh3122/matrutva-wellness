import type { MetadataRoute } from "next";
import { allPages } from "@/lib/site";
import { siteUrl } from "@/lib/seo";
import { getLiveProducts } from "@/lib/live-products";
import { alternatesFor } from "@/lib/i18n";

/** Marathi and Hindi copies of a translated page, with hreflang links between all three. */
function translated(path: string, priority: number) {
  const { languages } = alternatesFor(path, "en");
  const alternates = { languages: Object.fromEntries(Object.entries(languages).map(([k, v]) => [k, `${siteUrl}${v === "/" ? "" : v}`])) };
  return (["mr", "hi"] as const).map((l) => ({
    url: `${siteUrl}/${l}${path === "/" ? "" : path}`,
    changeFrequency: "weekly" as const,
    priority,
    alternates,
  }));
}

/** Lists every public page. Product URLs are added automatically from the product data. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getLiveProducts();
  const pages = allPages.map((item) => ({
    url: `${siteUrl}${item.href === "/" ? "" : item.href}`,
    changeFrequency: "weekly" as const,
    priority: item.href === "/" ? 1 : 0.8,
  }));
  const productPages = products.map((p) => ({
    url: `${siteUrl}/shop/${p.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));
  const extra = [{ url: `${siteUrl}/track-order`, changeFrequency: "monthly" as const, priority: 0.3 }];
  const languagePages = [...translated("/", 0.8), ...products.flatMap((p) => translated(`/shop/${p.slug}`, 0.7))];
  return [...pages, ...productPages, ...languagePages, ...extra];
}
