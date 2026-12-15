import type { CSSProperties } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";
import { BadgeProvisoire } from "@/components/ui/Badge";
import { CarteTarif, type CarteTarifProps } from "@/components/ui/CarteTarif";
import { Section, TitreSection, type SurtitreSection } from "./Section";

export type FormuleAffichee = Pick<
  CarteTarifProps,
  "formule" | "pour" | "inclusions" | "bouton" | "miseEnAvant" | "indisponible"
>;

export interface TarifsProps {
  titre: string;
  /** Bandeau visible au-dessus des cartes (« Prix de départ, provisoires... »). */
  bandeau: string;
  introduction: string;
  formules: FormuleAffichee[];
  /** Mentions sous les formules (ce qui n'est pas inclus, conditions de démarrage). */
  notes: string[];
  textes: Pick<
    CarteTarifProps,
    "libelleRecommande" | "libelleBientot" | "mentionPrix" | "libelleProvisoire" | "unite" | "libelleDe" | "libelleA"
  > & { libelleGlisser?: string };
  surtitre?: SurtitreSection;
}

/** Les montants viennent de lib/config/tarifs via CarteTarif : tant que `valide` est faux, aucun montant n'est affiché. */
export function Tarifs({ titre, bandeau, introduction, formules, notes, textes, surtitre }: TarifsProps) {
  // La carte mise en avant arrive en premier, puis ses voisines.
  const rangs = formules.map((f) => (f.miseEnAvant ? 0 : 1));
  return (
    <Section id="tarifs" titreId="titre-tarifs" ton="sand">
      <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <TitreSection id="titre-tarifs" surtitre={surtitre} className="max-w-[24ch]">
            {titre}
          </TitreSection>
          <p className="mt-5 text-ink-soft">{introduction}</p>
        </div>
        <p role="note" className="flex items-start gap-3 rounded-md border border-warning bg-warning-bg p-4 lg:col-span-5">
          {textes.libelleProvisoire ? <BadgeProvisoire libelle={textes.libelleProvisoire} className="shrink-0" /> : null}
          <span className="text-sm text-ink">{bandeau}</span>
        </p>
      </Reveal>

      <p className="mt-8 text-sm text-ink-soft lg:hidden">{textes.libelleGlisser ?? "Faites glisser pour voir les trois formules."}</p>
      <div
        role="region"
        aria-label={titre.replaceAll("*", "")}
        tabIndex={0}
        className="rangee-glisse mt-3 lg:mx-0 lg:mt-10 lg:grid lg:grid-cols-3 lg:items-stretch lg:gap-6 lg:overflow-visible lg:p-0"
      >
        {formules.map((f, i) => (
          <Reveal key={f.formule} rang={rangs[i]} className={cn("w-[90%] max-w-[24rem] shrink-0 snap-start lg:w-auto lg:max-w-none", f.miseEnAvant && "order-first lg:order-none")}>
            <div className="survol h-full" style={{ "--d": `${-i * 4.5}s` } as CSSProperties}>
              <CarteTarif {...f} {...textes} />
            </div>
          </Reveal>
        ))}
      </div>

      <ul className="mt-6 grid gap-x-8 gap-y-2 text-sm text-ink-soft lg:grid-cols-2">
        {notes.map((n) => (
          <li key={n} className="max-w-[62ch]">
            {n}
          </li>
        ))}
      </ul>
    </Section>
  );
}
