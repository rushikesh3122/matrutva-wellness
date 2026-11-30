import type { Metadata } from "next";
import { products } from "@/data/products";
import { getLiveProduct } from "@/lib/live-products";
import { ProductRoute } from "@/components/product/ProductPage";
import { alternatesFor } from "@/lib/i18n";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/shop/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = await getLiveProduct(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: `${product.shortDescription} ${product.description}`,
    alternates: alternatesFor(`/shop/${product.slug}`, "en"),
    openGraph: { images: [product.images[0].src] },
  };
}

export default function Page({ params }: PageProps<"/shop/[slug]">) {
  return <ProductRoute params={params} />;
}
