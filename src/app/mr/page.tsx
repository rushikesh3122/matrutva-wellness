import type { Metadata } from "next";
import { HomePage } from "@/components/home/HomePage";
import { homeText } from "@/content/i18n/home";
import { alternatesFor } from "@/lib/i18n";

export const metadata: Metadata = {
  title: { absolute: homeText.mr.meta.title },
  description: homeText.mr.meta.description,
  alternates: alternatesFor("/", "mr"),
  openGraph: { locale: "mr_IN", url: "/mr" },
};

export default function Page() {
  return <HomePage lang="mr" />;
}
