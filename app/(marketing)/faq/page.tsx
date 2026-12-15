import type { Metadata } from "next";
import { Faq } from "@/components/marketing/Faq";
import { BoutonLien } from "@/components/ui/Bouton";
import { FAQ } from "@/content/faq";
import { SEO } from "@/content/seo";
import { EnTetePage } from "../_composants/EnTetePage";

export const metadata: Metadata = {
  title: SEO.faq.titre,
  description: SEO.faq.description,
  alternates: { canonical: "/faq" },
  openGraph: { title: SEO.faq.titre, description: SEO.faq.description, url: "/faq" },
};

export default function PageFaq() {
  return (
    <>
      <EnTetePage surtitre="Questions"
        titre="Questions *fréquentes*" introduction="Délais, paiement, abonnement, nom de domaine. Une autre question ? Écrivez-nous.">
        <BoutonLien href="/contact" variante="contour" taille="lg">
          Nous contacter
        </BoutonLien>
      </EnTetePage>
      <Faq titre="Vos questions" questions={FAQ.questions} />
    </>
  );
}
