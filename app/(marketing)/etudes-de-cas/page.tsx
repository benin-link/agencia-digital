import type { Metadata } from "next";
import { Reveal } from "@/components/motion/Reveal";
import { Section, TitreSection } from "@/components/marketing/Section";
import { BoutonLien } from "@/components/ui/Bouton";
import { ETUDES_DE_CAS } from "@/content/etudes-de-cas";
import { SEO } from "@/content/seo";
import { EnTetePage } from "../_composants/EnTetePage";

export const metadata: Metadata = {
  title: SEO.etudesDeCas.titre,
  description: SEO.etudesDeCas.description,
  alternates: { canonical: "/etudes-de-cas" },
  openGraph: { title: SEO.etudesDeCas.titre, description: SEO.etudesDeCas.description, url: "/etudes-de-cas" },
};

/** Aucune étude réelle n'est publiée : l'état « à venir » est affiché, sans aucune étude fictive. */
export default function PageEtudesDeCas() {
  return (
    <>
      <EnTetePage titre={ETUDES_DE_CAS.titre} />
      <Section titreId="titre-a-venir">
        <Reveal className="grid gap-8 lg:grid-cols-12">
          <TitreSection id="titre-a-venir" className="max-w-[28ch] lg:col-span-6">
            {ETUDES_DE_CAS.etatVide.titre}
          </TitreSection>
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="text-lead text-ink-soft">{ETUDES_DE_CAS.etatVide.texte}</p>
            <h3 className="mt-10 text-h3">{ETUDES_DE_CAS.appel.titre}</h3>
            <p className="mt-2 text-ink-soft">{ETUDES_DE_CAS.appel.texte}</p>
            <div className="mt-6">
              <BoutonLien href={ETUDES_DE_CAS.appel.href} taille="lg" fleche>
                {ETUDES_DE_CAS.appel.libelle}
              </BoutonLien>
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
