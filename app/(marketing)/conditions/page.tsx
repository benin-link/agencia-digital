import type { Metadata } from "next";
import { CONDITIONS } from "@/content/legal";
import { SEO } from "@/content/seo";
import { PageTexte } from "../_composants/PageTexte";

export const metadata: Metadata = {
  title: SEO.conditions.titre,
  description: SEO.conditions.description,
  alternates: { canonical: "/conditions" },
  openGraph: { title: SEO.conditions.titre, description: SEO.conditions.description, url: "/conditions" },
};

export default function Page() {
  return <PageTexte page={CONDITIONS} />;
}
