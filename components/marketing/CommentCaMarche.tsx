import { EtapesTelephone, type Etape } from "@/components/motion/EtapesTelephone";
import { Reveal } from "@/components/motion/Reveal";
import { Section, TitreSection, type SurtitreSection } from "./Section";
import { EcranModele, EcranPartage, EcranProduit, EcranReglages } from "./Telephone";

export interface CommentCaMarcheProps {
  titre: string;
  etapes: Etape[];
  /** Phrase sous le titre. */
  phrase?: string;
  surtitre?: SurtitreSection;
}

const ECRANS = [<EcranModele key="m" />, <EcranProduit key="p" />, <EcranReglages key="r" />, <EcranPartage key="s" />];

export function CommentCaMarche({ titre, etapes, phrase, surtitre }: CommentCaMarcheProps) {
  return (
    <Section id="comment-ca-marche" titreId="titre-etapes">
      <Reveal className="mb-10 grid gap-6 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <TitreSection id="titre-etapes" surtitre={surtitre}>
            {titre}
          </TitreSection>
        </div>
        {phrase ? <p className="text-ink-soft lg:col-span-5">{phrase}</p> : null}
      </Reveal>
      <EtapesTelephone
        etapes={etapes}
        ecrans={ECRANS}
        descriptionTelephone="Exemple d'écran de création de boutique, qui change avec l'étape lue."
      />
    </Section>
  );
}
