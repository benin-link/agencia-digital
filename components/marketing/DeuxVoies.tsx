import type { CSSProperties } from "react";
import { Check } from "@/components/icones";
import { Reveal } from "@/components/motion/Reveal";
import { Carte, CarteTitre } from "@/components/ui/Carte";
import { BoutonLien } from "@/components/ui/Bouton";
import { cn } from "@/lib/utils";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { Section, TitreSection, type Lien, type SurtitreSection } from "./Section";

export interface Voie {
  /** Titre de la voie (« Je crée moi-même »). */
  titre: string;
  pourQui: string;
  /** Blocs de listes (« Ce que vous faites », « Ce que vous recevez »). */
  blocs: { titre: string; elements: string[] }[];
  /** Texte secondaire facultatif (« Services en plus, sur devis »). */
  enPlus?: { titre: string; texte: string };
  bouton: Lien;
  /** Emplacement d'une vraie photo (description de ce qu'il faut photographier). */
  photo?: string;
}

export interface DeuxVoiesProps {
  titre: string;
  introduction: string;
  voies: [Voie, Voie];
  surtitre?: SurtitreSection;
}

function CarteVoie({ voie, principale }: { voie: Voie; principale?: boolean }) {
  return (
    <Carte className={cn("flex h-full flex-col p-6 md:p-7", principale && "border-forest")}>
      <CarteTitre>{voie.titre}</CarteTitre>
      <p className="mt-3 text-ink-soft">{voie.pourQui}</p>
      {voie.blocs.map((bloc) => (
        <div key={bloc.titre} className="mt-5">
          <h4 className="surtitre text-ink-soft">{bloc.titre}</h4>
          <ul className="mt-2.5 flex flex-col gap-2">
            {bloc.elements.map((el) => (
              <li key={el} className="flex items-start gap-3">
                <Check size={18} strokeWidth={1.75} aria-hidden="true" className="mt-1 shrink-0 text-meadow" />
                <span>{el}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
      {voie.enPlus ? (
        <p className="mt-6 text-sm text-ink-soft">
          <span className="font-semibold text-ink">{voie.enPlus.titre}</span>
          {` ${voie.enPlus.texte}`}
        </p>
      ) : null}
      {voie.photo ? <PhotoSlot ratio="21/9" description={voie.photo} className="mt-6 hidden sm:flex" /> : null}
      <div className="mt-auto pt-6">
        <BoutonLien href={voie.bouton.href} variante={principale ? "primaire" : "secondaire"} fleche>
          {voie.bouton.libelle}
        </BoutonLien>
      </div>
    </Carte>
  );
}

/** Deux voies en composition asymétrique (5/7 sur grand écran) : le vert vif sur une seule, le vert profond sur l'autre. */
export function DeuxVoies({ titre, introduction, voies, surtitre }: DeuxVoiesProps) {
  return (
    <Section id="deux-voies" titreId="titre-voies" className="overflow-hidden">
      <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <TitreSection id="titre-voies" surtitre={surtitre} className="max-w-[26ch]">
            {titre}
          </TitreSection>
        </div>
        <p className="text-lead text-ink-soft lg:col-span-4">{introduction}</p>
      </Reveal>
      <div className="rangee-glisse mt-8 items-start md:mx-0 md:items-stretch md:grid md:grid-cols-12 md:gap-6 md:overflow-visible md:p-0 lg:mt-10">
        <Reveal className="w-[88%] shrink-0 snap-start md:col-span-5 md:w-auto">
          <div className="survol h-full"><CarteVoie voie={voies[0]} principale /></div>
        </Reveal>
        <Reveal className="w-[88%] shrink-0 snap-start md:col-span-7 md:w-auto" rang={1}>
          <div className="survol h-full" style={{ "--d": "-7s" } as CSSProperties}><CarteVoie voie={voies[1]} /></div>
        </Reveal>
      </div>
    </Section>
  );
}
