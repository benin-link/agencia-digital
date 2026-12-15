import type { Metadata } from "next";
import { Reveal } from "@/components/motion/Reveal";
import { RevealGroup } from "@/components/motion/RevealGroup";
import { Section, TitreSection } from "@/components/marketing/Section";
import { BoutonLien } from "@/components/ui/Bouton";
import { Check } from "@/components/icones";
import { A_PROPOS } from "@/content/a-propos";
import { lienWhatsApp } from "@/content/contact";
import { SEO } from "@/content/seo";
import { AppelAction } from "../_composants/AppelAction";
import { EnTetePage } from "../_composants/EnTetePage";

export const metadata: Metadata = {
  title: { absolute: SEO.aPropos.titre },
  description: SEO.aPropos.description,
  alternates: { canonical: "/a-propos" },
  openGraph: { title: SEO.aPropos.titre, description: SEO.aPropos.description, url: "/a-propos" },
};

export default function PageAPropos() {
  const wa = lienWhatsApp();
  return (
    <>
      <EnTetePage surtitre="À propos" titre={A_PROPOS.titre} />

      <Section titreId="titre-histoire">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <TitreSection id="titre-histoire" surtitre={{ numero: "01", libelle: "Histoire" }}>{A_PROPOS.histoire.titre}</TitreSection>
          </Reveal>
          <Reveal className="flex flex-col gap-5 text-lead lg:col-span-7 lg:col-start-6">
            {A_PROPOS.histoire.paragraphes.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
        </div>
      </Section>

      <Section ton="sand" titreId="titre-mission">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <TitreSection id="titre-mission" surtitre={{ numero: "02", libelle: "Mission" }}>{A_PROPOS.mission.titre}</TitreSection>
          </Reveal>
          <Reveal className="lg:col-span-7 lg:col-start-6">
            <p className="font-display text-[clamp(1.5rem,1.2rem+1.4vw,2.25rem)] leading-snug text-forest" style={{ fontVariationSettings: '"SOFT" 100' }}>
              <em>{A_PROPOS.mission.texte}</em>
            </p>
          </Reveal>
        </div>
      </Section>

      <Section titreId="titre-valeurs">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <TitreSection id="titre-valeurs" surtitre={{ numero: "03", libelle: "Valeurs" }}>{A_PROPOS.valeurs.titre}</TitreSection>
          </Reveal>
          <RevealGroup as="ul" enfantAs="li" className="lg:col-span-7 lg:col-start-6" classeEnfant="border-t border-linen py-5 first:border-t-0 first:pt-0">
            {A_PROPOS.valeurs.elements.map((v) => (
              <p key={v.titre}>
                <span className="font-display text-h3 text-ink">{v.titre}</span>
                <span className="mt-1 block text-ink-soft">{v.texte}</span>
              </p>
            ))}
          </RevealGroup>
        </div>
      </Section>

      <Section ton="sand" titreId="titre-distinction">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <TitreSection id="titre-distinction" surtitre={{ numero: "04", libelle: "Différence" }}>{A_PROPOS.distinction.titre}</TitreSection>
          </Reveal>
          <RevealGroup as="ul" enfantAs="li" className="flex flex-col lg:col-span-7 lg:col-start-6" classeEnfant="flex items-start gap-3 py-2">
            {A_PROPOS.distinction.elements.map((e) => (
              <p key={e} className="flex items-start gap-3">
                <Check size={20} strokeWidth={1.75} aria-hidden="true" className="mt-1 shrink-0 text-meadow" />
                <span className="text-lead">{e}</span>
              </p>
            ))}
          </RevealGroup>
        </div>
      </Section>

      <Section titreId="titre-etat">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <TitreSection id="titre-etat" surtitre={{ numero: "05", libelle: "Aujourd'hui" }}>{A_PROPOS.etat.titre}</TitreSection>
          </Reveal>
          <Reveal className="lg:col-span-7 lg:col-start-6">
            <p className="text-lead text-ink-soft">{A_PROPOS.etat.texte}</p>
          </Reveal>
        </div>
      </Section>

      <AppelAction titre={A_PROPOS.appel.titre} surtitre="Prochaine étape">
        <BoutonLien href={A_PROPOS.appel.listeAttente.href} taille="lg" fleche>
          {A_PROPOS.appel.listeAttente.libelle}
        </BoutonLien>
        {wa ? (
          <BoutonLien href={wa} externe taille="lg" variante="contour" surSombre>
            {A_PROPOS.appel.whatsapp}
          </BoutonLien>
        ) : null}
      </AppelAction>
    </>
  );
}
