import type { Metadata } from "next";
import { SEO } from "@/content/seo";
import { EnTetePage } from "../_composants/EnTetePage";
import { SectionContact } from "../_composants/SectionContact";

export const metadata: Metadata = {
  title: SEO.contact.titre,
  description: SEO.contact.description,
  alternates: { canonical: "/contact" },
  openGraph: { title: SEO.contact.titre, description: SEO.contact.description, url: "/contact" },
};

export default function PageContact() {
  return (
    <>
      <EnTetePage surtitre="Contact" titre="Contact" />
      <SectionContact titre="Une question ? Écrivez-nous." />
    </>
  );
}
