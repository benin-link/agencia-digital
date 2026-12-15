import { Reveal } from "@/components/motion/Reveal";
import { Accordeon } from "@/components/ui/Accordeon";
import { Section, TitreSection, type SurtitreSection } from "./Section";

export interface FaqProps {
  titre: string;
  questions: { question: string; reponse: string }[];
  surtitre?: SurtitreSection;
}

export function Faq({ titre, questions, surtitre }: FaqProps) {
  return (
    <Section id="questions" titreId="titre-faq" ton="sand">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            <TitreSection id="titre-faq" surtitre={surtitre}>
              {titre}
            </TitreSection>
          </div>
        </div>
        {/* La liste entre par un fondu simple, sans décalage. */}
        <Reveal distance={0} className="lg:col-span-8">
          <Accordeon elements={questions.map((q) => ({ question: q.question, reponse: <p>{q.reponse}</p> }))} />
        </Reveal>
      </div>
    </Section>
  );
}
