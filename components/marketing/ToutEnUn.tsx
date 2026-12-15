import { Check, ClipboardList } from "lucide-react";
import { Icone } from "@/components/icones";
import { BoucleLente } from "@/components/motion/BoucleLente";
import { Reveal } from "@/components/motion/Reveal";
import { RevealGroup } from "@/components/motion/RevealGroup";
import { BoutonLien } from "@/components/ui/Bouton";
import { Section, TitreSection, type ElementIcone, type Lien, type SurtitreSection } from "./Section";

export interface ToutEnUnProps {
  titre: string;
  introduction: string;
  elements: ElementIcone[];
  surtitre?: SurtitreSection;
  /** Bouton de la colonne collante. */
  bouton?: Lien;
}

const ETATS = ["Reçue", "Confirmée", "Livrée"] as const;

/** Fiche de suivi d'une commande d'exemple (statuts réels : reçue, confirmée, livrée). */
function FicheSuivi() {
  return (
    <div
      role="img"
      aria-label="Exemple de suivi de commande : reçue, confirmée, puis livrée."
      className="rounded-lg border border-linen bg-cream p-5 shadow-1"
    >
      <div aria-hidden="true">
        <div className="flex items-center justify-between gap-3">
          <p className="flex items-center gap-2 font-semibold text-ink">
            <ClipboardList size={18} strokeWidth={1.75} className="text-forest" />
            Commande d&apos;exemple
          </p>
          <span className="rounded-xs border border-linen bg-sand px-1.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-ink">
            Exemple
          </span>
        </div>
        <p className="mt-1 text-sm text-ink-soft">1 x Robe en wax, client d&apos;exemple</p>
        <ol className="mt-4 grid grid-cols-3 border-t border-linen pt-4">
          {ETATS.map((etat, i) => (
            <li key={etat} className="flex flex-col gap-2">
              <span className="flex items-center">
                <span className="relative grid size-6 shrink-0 place-items-center">
                  {i === 0 ? (
                    <span className="grid size-6 place-items-center rounded-xs bg-forest text-cream">
                      <Check size={14} strokeWidth={2.25} />
                    </span>
                  ) : (
                    <>
                      <span className="grid size-6 place-items-center rounded-xs border border-stem text-ink-soft">
                        <span className="text-xs font-semibold">{i + 1}</span>
                      </span>
                      <span className={`suivi-a suivi-${i + 1} absolute inset-0 grid place-items-center rounded-xs bg-forest text-cream`}>
                        <Check size={14} strokeWidth={2.25} />
                      </span>
                    </>
                  )}
                </span>
                {i < 2 ? (
                  <span className="relative h-px flex-1 bg-linen">
                    <span className={`suivi-a suivi-l${i + 1} absolute inset-0 bg-forest`} />
                  </span>
                ) : null}
              </span>
              <span className="text-sm font-semibold text-ink">{etat}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/**
 * Liste de lignes (pas de grille de cartes). Les lignes ne sont pas des liens : pas de flèche
 * ni d'effet de survol (revue QA). La colonne gauche reste collante sur grand écran : titre,
 * fiche de suivi d'exemple et bouton, à côté des huit lignes.
 */
export function ToutEnUn({ titre, introduction, elements, surtitre, bouton }: ToutEnUnProps) {
  return (
    <Section id="tout-en-un" titreId="titre-tout-en-un">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <Reveal className="lg:sticky lg:top-24">
            <TitreSection id="titre-tout-en-un" surtitre={surtitre}>
              {titre}
            </TitreSection>
            <p className="mt-5 text-lead text-ink-soft">{introduction}</p>
            <div className="mt-8">
              <BoucleLente className="">
                <FicheSuivi />
              </BoucleLente>
            </div>
            {bouton ? (
              <div className="mt-6">
                <BoutonLien href={bouton.href} fleche>
                  {bouton.libelle}
                </BoutonLien>
              </div>
            ) : null}
          </Reveal>
        </div>

        <RevealGroup
          as="ul"
          enfantAs="li"
          decalage={60}
          className="grid grid-cols-2 self-start border-l border-t border-linen lg:col-span-7"
          classeEnfant="border-b border-r border-linen"
        >
          {elements.map((el, i) => (
            <div key={el.titre} className="flex h-full flex-col gap-2 p-3.5 sm:gap-3 sm:p-5">
              <div className="flex items-center justify-between">
                <span aria-hidden="true" className="font-display text-sm font-medium text-meadow">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <Icone nom={el.icone} taille={20} className="text-forest" />
              </div>
              <div>
                <h3 className="text-base leading-snug sm:text-xl">{el.titre}</h3>
                <p className="mt-1 text-sm text-ink-soft">{el.texte}</p>
              </div>
            </div>
          ))}
        </RevealGroup>
      </div>
    </Section>
  );
}
