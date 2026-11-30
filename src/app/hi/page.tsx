import type { Metadata } from "next";
import { HomePage } from "@/components/home/HomePage";
import { homeText } from "@/content/i18n/home";
import { alternatesFor } from "@/lib/i18n";

export const metadata: Metadata = {
  title: { absolute: homeText.hi.meta.title },
  description: homeText.hi.meta.description,
  alternates: alternatesFor("/", "hi"),
  openGraph: { locale: "hi_IN", url: "/hi" },
};

export default function Page() {
  return <HomePage lang="hi" />;
}
