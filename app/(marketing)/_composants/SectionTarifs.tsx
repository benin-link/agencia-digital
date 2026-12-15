import type { SurtitreSection } from "@/components/marketing/Section";
import { Tarifs } from "@/components/marketing/Tarifs";
import { FORMULES, TARIFS_TEXTES, VENTES_OUVERTES } from "@/content/offres";

/** Section tarifs assemblée depuis content/offres.ts. Aucun montant ici : CarteTarif lit lib/config/tarifs. */
export function SectionTarifs({ surtitre }: { surtitre?: SurtitreSection } = {}) {
  return (
    <Tarifs
      titre={TARIFS_TEXTES.titre}
      surtitre={surtitre}
      bandeau={TARIFS_TEXTES.bandeau}
      introduction={TARIFS_TEXTES.introduction}
      notes={TARIFS_TEXTES.notes}
      textes={{
        libelleRecommande: TARIFS_TEXTES.libelleRecommande,
        libelleBientot: TARIFS_TEXTES.libelleBientot,
        mentionPrix: TARIFS_TEXTES.mentionPrix,
        libelleProvisoire: TARIFS_TEXTES.libelleProvisoire,
        unite: TARIFS_TEXTES.unite,
        libelleDe: TARIFS_TEXTES.libelleDe,
        libelleA: TARIFS_TEXTES.libelleA,
      }}
      formules={FORMULES.map((f) => ({
        formule: f.formule,
        pour: f.pour,
        inclusions: f.inclusions,
        miseEnAvant: f.miseEnAvant,
        bouton: {
          libelle: VENTES_OUVERTES ? f.libelleChoisir : TARIFS_TEXTES.libellePrevenir,
          href: "/liste-attente",
        },
      }))}
    />
  );
}
