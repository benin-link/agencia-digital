import type { CSSProperties } from "react";
import { EcranBoutique, Telephone } from "@/components/marketing/Telephone";
import type { Metadata } from "next";
import { ModelesParMetier } from "@/components/marketing/ModelesParMetier";
import { BoutonLien } from "@/components/ui/Bouton";
import { MODELES, MODELES_TEXTES } from "@/content/modeles";
import { SEO } from "@/content/seo";
import { EnTetePage } from "../_composants/EnTetePage";

export const metadata: Metadata = {
  title: SEO.modeles.titre,
  description: SEO.modeles.description,
  alternates: { canonical: "/modeles" },
  openGraph: { title: SEO.modeles.titre, description: SEO.modeles.description, url: "/modeles" },
};

export default function PageModeles() {
  return (
    <>
      <EnTetePage
        surtitre="Modèles"
        titre="Les modèles de *boutique*"
        introduction={MODELES_TEXTES.introduction}
        visuel={
          <div className="flex justify-center gap-4 overflow-hidden rounded-lg border border-linen bg-sand/60 px-4 py-8">
            <Telephone description="Exemple de boutique du modèle Restauration." className="w-[13rem]">
              <EcranBoutique metier="restauration" panier={false} />
            </Telephone>
            <Telephone description="Exemple de boutique du modèle Beauté." className="mt-10 hidden w-[13rem] sm:block" style={{ "--d": "-11s" } as CSSProperties}>
              <EcranBoutique metier="beaute" panier={false} />
            </Telephone>
          </div>
        }
      >
        <BoutonLien href="/vendeur/creer" taille="lg" fleche>
          Créer ma boutique
        </BoutonLien>
      </EnTetePage>
      <ModelesParMetier
        titre={MODELES_TEXTES.titre}
        introduction="Choisissez celui qui ressemble à votre métier. Vous pourrez tout changer ensuite."
        mention={MODELES_TEXTES.mention}
        libelleLien={MODELES_TEXTES.libelleLien}
        libelleExemple={MODELES_TEXTES.libelleExemple}
        legendeImageAbsente={MODELES_TEXTES.legendeImageAbsente}
        modeles={MODELES.map((m) => ({
          nom: m.nom,
          metier: m.pourQui,
          href: `/modeles/${m.slug}`,
          etiquettes: m.boutiqueDemo ? ["Boutique d'exemple"] : undefined,
          descriptionImage: m.descriptionCapture,
          apercu: m.slug,
        }))}
      />
    </>
  );
}
