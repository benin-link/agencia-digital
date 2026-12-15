import type { Metadata } from "next";
import { BoutonLien } from "@/components/ui/Bouton";
import { MERCI } from "@/content/liste-attente";
import { SEO } from "@/content/seo";
import { EnTetePage } from "../../_composants/EnTetePage";

export const metadata: Metadata = {
  title: SEO.merci.titre,
  description: SEO.merci.description,
  robots: { index: false },
};

export default function PageMerci() {
  return (
    <EnTetePage titre={MERCI.titre} introduction={MERCI.texte}>
      <BoutonLien href="/" taille="lg" variante="contour">
        {MERCI.libelleAccueil}
      </BoutonLien>
    </EnTetePage>
  );
}
