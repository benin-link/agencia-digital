import type { CSSProperties } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { BadgeExemple } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";
import { Section, TitreSection, texteRiche, type SurtitreSection } from "./Section";

export interface PanneauAvantApres {
  titre: string;
  /** Une ligne par situation (par exemple un moment de la journée du vendeur). */
  lignes: string[];
}

export interface AvantApresSectionProps {
  titre: string;
  /** Mention obligatoire : situation type donnée à titre d'exemple, jamais un résultat client. */
  mention: string;
  libelleExemple: string;
  avant: PanneauAvantApres;
  apres: PanneauAvantApres;
  /** Conservé pour compatibilité (l'ancienne bascule a été retirée). */
  libelleBascule?: string;
  phraseFin?: string;
  surtitre?: SurtitreSection;
}

function Panneau({ panneau, ton }: { panneau: PanneauAvantApres; ton: "avant" | "apres" }) {
  const sombre = ton === "apres";
  return (
    <div style={{ "--d": sombre ? "-7s" : "0s" } as CSSProperties} className={cn("h-full rounded-lg border p-6 md:p-8", sombre ? "on-dark texture-encre border-deep text-paper" : "border-linen bg-cream text-ink")}>
      <h3 className={cn("text-h3", !sombre && "text-ink-soft line-through decoration-stem decoration-1")}>{panneau.titre}</h3>
      <ol className="mt-5">
        {panneau.lignes.map((ligne, i) => (
          <li
            key={ligne}
            className={cn("grid grid-cols-[2rem_1fr] gap-2 border-t py-2.5 first:border-t-0 first:pt-0 last:pb-0", sombre ? "border-forest" : "border-linen")}
          >
            <span aria-hidden="true" className={cn("font-display text-sm", sombre ? "text-sprout" : "text-ink-soft")}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className={sombre ? "text-paper" : "text-ink-soft"}>{ligne}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/**
 * Comparaison avant / après côte à côte (empilée en mobile). Le panneau « Après » se dévoile une fois
 * par découpe de gauche à droite (800 ms) à l'entrée dans l'écran. Sans JavaScript ou sous
 * prefers-reduced-motion : les deux panneaux sont affichés directement.
 */
export function AvantApresSection({ titre, mention, libelleExemple, avant, apres, phraseFin, surtitre }: AvantApresSectionProps) {
  return (
    <Section id="avant-apres" titreId="titre-avant-apres" ton="sand">
      <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <TitreSection id="titre-avant-apres" surtitre={surtitre} className="max-w-[24ch]">
            {titre}
          </TitreSection>
        </div>
        <p className="flex flex-wrap items-center gap-3 text-sm text-ink-soft lg:col-span-4">
          <BadgeExemple libelle={libelleExemple} />
          <span>{mention}</span>
        </p>
      </Reveal>
      <div className="rangee-glisse mt-8 md:mx-0 md:grid md:grid-cols-2 md:gap-4 md:overflow-visible md:p-0 lg:mt-10">
        <div className="w-[86%] shrink-0 snap-start md:w-auto">
          <Panneau panneau={avant} ton="avant" />
        </div>
        <Reveal className="volet w-[86%] shrink-0 snap-start md:w-auto">
          <Panneau panneau={apres} ton="apres" />
        </Reveal>
      </div>
      {phraseFin ? <p className="titre-editorial mt-8 max-w-none font-display text-h3 text-forest">{texteRiche(phraseFin)}</p> : null}
    </Section>
  );
}
