import type { CSSProperties } from "react";
import Image from "next/image";
import { BoucleLente } from "@/components/motion/BoucleLente";
import { Icone } from "@/components/icones";
import { Reveal } from "@/components/motion/Reveal";
import { RevealGroup } from "@/components/motion/RevealGroup";
import {
  Section,
  TitreSection,
  type ElementIcone,
  type ImageSource,
  type SurtitreSection,
} from "./Section";

export interface MoyensPaiementProps {
  titre: string;
  texte: string;
  /** Titre du panneau de lignes (« Comment le client paie »). */
  titrePanneau: string;
  /** Trois lignes, une par moyen de paiement. */
  moyens: ElementIcone[];
  /** Vrais logos fournis par les opérateurs. Absents : rien n'est affiché (jamais de faux logo). */
  logos?: ImageSource[];
  mention?: string;
  surtitre?: SurtitreSection;
}

/**
 * Bande sombre (vert encre texturé) en grille à filets : titre, puis une cellule par moyen de paiement.
 * Aucun logo d'opérateur tant que les vrais fichiers ne sont pas fournis.
 */
export function MoyensPaiement({
  titre,
  texte,
  moyens,
  logos,
  mention,
  surtitre,
}: MoyensPaiementProps) {
  return (
    <Section id="paiements" titreId="titre-paiements" ton="sombre" className="overflow-hidden">
      <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <TitreSection id="titre-paiements" surtitre={surtitre} surSombre>
            {titre}
          </TitreSection>
        </div>
        <p className="text-lead text-mist lg:col-span-5">{texte}</p>
      </Reveal>
      {logos && logos.length > 0 ? (
        <RevealGroup
          as="ul"
          enfantAs="li"
          duree={320}
          decalage={70}
          distance={0}
          className="mt-8 flex flex-wrap items-center gap-6"
        >
          {logos.map((logo) => (
            <Image
              key={logo.src}
              src={logo.src}
              alt={logo.alt}
              width={logo.largeur}
              height={logo.hauteur}
              className="h-10 w-auto"
            />
          ))}
        </RevealGroup>
      ) : null}

      <BoucleLente surSombre>
        <RevealGroup
          as="ol"
          enfantAs="li"
          duree={320}
          decalage={70}
          className="mt-8 grid border-l border-t border-forest md:grid-cols-3"
          classeEnfant="border-b border-r border-forest"
        >
          {moyens.map((m, i) => (
            <div
              key={m.titre}
              className="relative flex h-full flex-col gap-3 p-5 md:gap-4 md:p-6"
              style={{ "--d": `${i * 15}s` } as CSSProperties}
            >
              <span
                aria-hidden="true"
                className="pay-barre absolute inset-x-0 top-0 h-[2px] bg-leaf"
              />
              <div className="flex items-center justify-between">
                <span
                  aria-hidden="true"
                  className="pay-numero font-display text-sm font-medium text-sprout"
                >{`0${i + 1}`}</span>
                <Icone nom={m.icone} taille={22} className="text-sprout" />
              </div>
              <div>
                <h3 className="text-xl text-paper">
                  <span className="sr-only">{`${i + 1}. `}</span>
                  {m.titre}
                </h3>
                <p className="mt-2 text-mist">{m.texte}</p>
              </div>
            </div>
          ))}
        </RevealGroup>
      </BoucleLente>
      {mention ? <p className="mt-4 text-sm text-mist">{mention}</p> : null}
    </Section>
  );
}
