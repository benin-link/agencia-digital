import type { Metadata } from "next";
import { MENTIONS_LEGALES } from "@/content/legal";
import { SEO } from "@/content/seo";
import { PageTexte } from "../_composants/PageTexte";

export const metadata: Metadata = {
  title: SEO.mentionsLegales.titre,
  description: SEO.mentionsLegales.description,
  alternates: { canonical: "/mentions-legales" },
  openGraph: { title: SEO.mentionsLegales.titre, description: SEO.mentionsLegales.description, url: "/mentions-legales" },
};

export default function Page() {
  return <PageTexte page={MENTIONS_LEGALES} />;
}
