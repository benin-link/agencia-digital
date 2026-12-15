import type { CSSProperties } from "react";
import { RevealGroup } from "@/components/motion/RevealGroup";
import { Section, Surtitre, texteRiche, type SurtitreSection } from "./Section";

export interface EngagementsProps {
  titre: string;
  engagements: { titre: string; texte: string }[];
  surtitre?: SurtitreSection;
}

/**
 * Bandeau de confiance en grille à filets : le titre occupe la première cellule, puis un engagement
 * numéroté par cellule. Aucun logo, aucun client, aucun chiffre.
 */
export function Engagements({ titre, engagements, surtitre }: EngagementsProps) {
  return (
    <Section id="engagements" titreId="titre-engagements">
      <RevealGroup
        as="div"
        enfantAs="div"
        decalage={60}
        className="rangee-glisse sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-0 sm:overflow-visible sm:border-l sm:border-t sm:border-linen sm:p-0 lg:grid-cols-4"
        classeEnfant="w-[78%] shrink-0 snap-start border border-linen sm:w-auto sm:border-0 sm:border-b sm:border-r"
      >
        {[
          <div key="titre" className="flex h-full flex-col justify-between gap-6 bg-ink p-6 text-paper md:p-7">
            {surtitre ? <Surtitre {...surtitre} surSombre /> : null}
            <h2 id="titre-engagements" className="text-[1.875rem] leading-[1.1] md:text-[2.125rem]">
              {texteRiche(titre)}
            </h2>
          </div>,
          ...engagements.map((e, i) => (
            <div key={e.titre} className="relative flex h-full flex-col gap-3 p-5 md:p-6" style={{ "--d": `${i * 8}s` } as CSSProperties}>
              <span aria-hidden="true" className="font-display text-sm font-medium text-meadow">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-xl leading-snug">
                <span className="sr-only">{`${i + 1}. `}</span>
                {e.titre}
              </h3>
              <p className="text-sm text-ink-soft">{e.texte}</p>
            </div>
          )),
        ]}
      </RevealGroup>
    </Section>
  );
}
