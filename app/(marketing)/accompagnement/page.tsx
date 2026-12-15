import { AppelFinal } from "@/components/marketing/AppelFinal";
import type { Metadata } from "next";
import { DeuxVoies, type Voie } from "@/components/marketing/DeuxVoies";
import { Engagements } from "@/components/marketing/Engagements";
import { BoutonLien } from "@/components/ui/Bouton";
import { APPEL_FINAL, VOIES } from "@/content/accueil";
import { ENGAGEMENTS } from "@/content/engagements";
import { SEO } from "@/content/seo";
import { SITE } from "@/lib/config/marque";
import { EnTetePage } from "../_composants/EnTetePage";

export const metadata: Metadata = {
  title: SEO.accompagnement.titre,
  description: SEO.accompagnement.description,
  alternates: { canonical: "/accompagnement" },
  openGraph: { title: SEO.accompagnement.titre, description: SEO.accompagnement.description, url: "/accompagnement" },
};

export default function PageAccompagnement() {
  return (
    <>
      <EnTetePage
        surtitre="Accompagnement"
        titre={`Laissez ${SITE.nom} créer votre *boutique*.`}
        introduction="Vous n'avez pas le temps, ou vous préférez qu'on s'en charge : un abonnement mensuel comprend le site, l'hébergement et la maintenance."
      >
        <BoutonLien href="/liste-attente" taille="lg" fleche>
          {VOIES.voies[1].bouton.libelle}
        </BoutonLien>
        <BoutonLien href="/offres" taille="lg" variante="contour">
          Voir les formules
        </BoutonLien>
      </EnTetePage>
      <DeuxVoies {...VOIES} voies={VOIES.voies as [Voie, Voie]} />
      <Engagements {...ENGAGEMENTS} />
      <AppelFinal {...APPEL_FINAL} />
    </>
  );
}
