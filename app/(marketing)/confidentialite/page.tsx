import type { Metadata } from "next";
import { CONFIDENTIALITE } from "@/content/legal";
import { SEO } from "@/content/seo";
import { PageTexte } from "../_composants/PageTexte";

export const metadata: Metadata = {
  title: SEO.confidentialite.titre,
  description: SEO.confidentialite.description,
  alternates: { canonical: "/confidentialite" },
  openGraph: { title: SEO.confidentialite.titre, description: SEO.confidentialite.description, url: "/confidentialite" },
};

export default function Page() {
  return <PageTexte page={CONFIDENTIALITE} />;
}
