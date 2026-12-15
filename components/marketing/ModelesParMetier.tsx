import { Reveal } from "@/components/motion/Reveal";
import { RevealGroup } from "@/components/motion/RevealGroup";
import { CarteModele, type CarteModeleProps } from "@/components/ui/CarteModele";
import { Section, TitreSection, type SurtitreSection } from "./Section";

export type ModeleAffiche = Pick<
  CarteModeleProps,
  "nom" | "metier" | "href" | "etiquettes" | "image" | "descriptionImage" | "apercu"
>;

export interface ModelesParMetierProps {
  titre: string;
  introduction: string;
  modeles: ModeleAffiche[];
  libelleLien: string;
  libelleExemple: string;
  legendeImageAbsente: string;
  mention?: string;
  surtitre?: SurtitreSection;
}

/** Section sombre (vert encre) : l'unique section sombre de la page d'accueil avec le pied de page. */
export function ModelesParMetier({
  titre,
  introduction,
  modeles,
  libelleLien,
  libelleExemple,
  legendeImageAbsente,
  mention,
  surtitre,
}: ModelesParMetierProps) {
  return (
    <Section id="modeles" titreId="titre-modeles" ton="sombre" className="overflow-hidden">
      <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <TitreSection id="titre-modeles" surtitre={surtitre} surSombre>
            {titre}
          </TitreSection>
        </div>
        <div className="lg:col-span-5">
          <p className="text-mist">{introduction}</p>
          {mention ? <p className="mt-3 text-sm text-mist">{mention}</p> : null}
        </div>
      </Reveal>

      <RevealGroup as="ul" enfantAs="li" decalage={70} className="mt-10 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
        {modeles.map((m) => (
          <div key={m.nom} className="survol h-full">
            <CarteModele
              {...m}
              libelleLien={libelleLien}
              libelleExemple={libelleExemple}
              legendeImageAbsente={legendeImageAbsente}
              surSombre
            />
          </div>
        ))}
      </RevealGroup>

    </Section>
  );
}
