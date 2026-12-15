import { ContactCompact } from "../_composants/ContactCompact";
import type { Metadata } from "next";
import { LISTE_ATTENTE } from "@/content/liste-attente";
import { SEO } from "@/content/seo";
import { EnTetePage } from "../_composants/EnTetePage";
import { SectionListeAttente } from "../_composants/SectionListeAttente";

export const metadata: Metadata = {
  title: SEO.listeAttente.titre,
  description: SEO.listeAttente.description,
  alternates: { canonical: "/liste-attente" },
  openGraph: { title: SEO.listeAttente.titre, description: SEO.listeAttente.description, url: "/liste-attente" },
};

export default function PageListeAttente() {
  return (
    <>
      <EnTetePage surtitre="Liste d'attente" titre={LISTE_ATTENTE.titre} />
      <SectionListeAttente titre="Dites-nous ce que vous *vendez*." texte={LISTE_ATTENTE.texte} complement={<ContactCompact />} />
    </>
  );
}
