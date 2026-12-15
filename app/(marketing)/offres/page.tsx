import { AppelFinal } from "@/components/marketing/AppelFinal";
import { APPEL_FINAL } from "@/content/accueil";
import type { Metadata } from "next";
import { BoutonLien } from "@/components/ui/Bouton";
import { SEO } from "@/content/seo";
import { Engagements } from "@/components/marketing/Engagements";
import { ENGAGEMENTS } from "@/content/engagements";
import { SectionTarifs } from "../_composants/SectionTarifs";
import { EnTetePage } from "../_composants/EnTetePage";

export const metadata: Metadata = {
  title: SEO.offres.titre,
  description: SEO.offres.description,
  alternates: { canonical: "/offres" },
  openGraph: { title: SEO.offres.titre, description: SEO.offres.description, url: "/offres" },
};

export default function PageOffres() {
  return (
    <>
      <EnTetePage surtitre="Tarifs" titre="Tarifs et *formules*" introduction="Un abonnement mensuel avec le site, l'hébergement et la maintenance, ou une boutique que vous créez vous-même.">
        <BoutonLien href="/vendeur/creer" taille="lg" fleche>
          Créer ma boutique
        </BoutonLien>
        <BoutonLien href="/liste-attente" taille="lg" variante="contour">
          Rejoindre la liste d&apos;attente
        </BoutonLien>
      </EnTetePage>
      <SectionTarifs surtitre={{ numero: "01", libelle: "Formules" }} />
      <Engagements {...ENGAGEMENTS} surtitre={{ numero: "02", libelle: "Engagements" }} />
      <AppelFinal {...APPEL_FINAL} />
    </>
  );
}
