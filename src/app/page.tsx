import type { Metadata } from "next";
import { HomePage } from "@/components/home/HomePage";
import { homeText } from "@/content/i18n/home";
import { alternatesFor } from "@/lib/i18n";

export const metadata: Metadata = {
  title: { absolute: homeText.en.meta.title },
  description: homeText.en.meta.description,
  alternates: alternatesFor("/", "en"),
};

/** Homepage in the Figma style. Marathi and Hindi versions live at /mr and /hi. */
export default function Page() {
  return <HomePage />;
}
