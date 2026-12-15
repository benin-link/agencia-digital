import type { Metadata } from "next";
import { Engagements } from "@/components/marketing/Engagements";
import { ENGAGEMENTS } from "@/content/engagements";
import { SEO } from "@/content/seo";
import { EnTetePage } from "../_composants/EnTetePage";

export const metadata: Metadata = {
  title: SEO.engagements.titre,
  description: SEO.engagements.description,
  alternates: { canonical: "/engagements" },
  openGraph: { title: SEO.engagements.titre, description: SEO.engagements.description, url: "/engagements" },
};

export default function PageEngagements() {
  return (
    <>
      <EnTetePage surtitre="Engagements" titre="Nos engagements de *confiance*" introduction="Sept promesses, écrites noir sur blanc." />
      <Engagements {...ENGAGEMENTS} />
    </>
  );
}
