import type { Metadata } from "next";
import { products } from "@/data/products";
import { getLiveProduct } from "@/lib/live-products";
import { localizeProduct } from "@/content/i18n/products";
import { ProductRoute } from "@/components/product/ProductPage";
import { alternatesFor } from "@/lib/i18n";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/mr/shop/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const live = await getLiveProduct(slug);
  if (!live) return {};
  const product = localizeProduct(live, "mr");
  return {
    title: product.name,
    description: `${product.shortDescription} ${product.description}`,
    alternates: alternatesFor(`/shop/${product.slug}`, "mr"),
    openGraph: { images: [product.images[0].src], locale: "mr_IN" },
  };
}

export default function Page({ params }: PageProps<"/mr/shop/[slug]">) {
  return <ProductRoute params={params} lang="mr" />;
}
