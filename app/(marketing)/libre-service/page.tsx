import { EcranBoutique, Telephone } from "@/components/marketing/Telephone";
import type { Metadata } from "next";
import { CommentCaMarche } from "@/components/marketing/CommentCaMarche";
import { BoutonLien } from "@/components/ui/Bouton";
import { ETAPES } from "@/content/accueil";
import { SEO } from "@/content/seo";
import { AppelAction } from "../_composants/AppelAction";
import { EnTetePage } from "../_composants/EnTetePage";

export const metadata: Metadata = {
  title: SEO.libreService.titre,
  description: SEO.libreService.description,
  alternates: { canonical: "/libre-service" },
  openGraph: { title: SEO.libreService.titre, description: SEO.libreService.description, url: "/libre-service" },
};

export default function PageLibreService() {
  return (
    <>
      <EnTetePage
        surtitre="Libre-service"
        visuel={
          <div className="flex justify-center rounded-lg border border-linen bg-sand/60 py-8">
            <Telephone description="Exemple de boutique créée en libre-service, avec des produits d'exemple.">
              <EcranBoutique metier="beaute" />
            </Telephone>
          </div>
        }
        titre="Créez votre boutique *vous-même*, en quelques minutes."
        introduction="Vous avez un peu de temps et vous voulez avancer tout de suite : choisissez un modèle, ajoutez vos produits, partagez votre lien."
      >
        <BoutonLien href="/vendeur/creer" taille="lg" fleche>
          Créer ma boutique
        </BoutonLien>
      </EnTetePage>
      <CommentCaMarche {...ETAPES} />
      <AppelAction titre="Pas le temps ? Laissez-nous faire.">
        <BoutonLien href="/accompagnement" taille="lg" variante="contour" surSombre>
          Voir l&apos;accompagnement
        </BoutonLien>
      </AppelAction>
    </>
  );
}
