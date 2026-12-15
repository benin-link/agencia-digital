import type { Metadata } from "next";
import { Icone } from "@/components/icones";
import { Reveal } from "@/components/motion/Reveal";
import { RevealGroup } from "@/components/motion/RevealGroup";
import { Section } from "@/components/marketing/Section";
import { BoutonLien } from "@/components/ui/Bouton";
import { lienWhatsApp } from "@/content/contact";
import { SEO } from "@/content/seo";
import { SERVICES } from "@/content/services";
import { EnTetePage } from "../_composants/EnTetePage";

export const metadata: Metadata = {
  title: SEO.services.titre,
  description: SEO.services.description,
  alternates: { canonical: "/services" },
  openGraph: { title: SEO.services.titre, description: SEO.services.description, url: "/services" },
};

export default function PageServices() {
  const wa = lienWhatsApp("Bonjour, je voudrais un devis pour un service en plus du site.");
  return (
    <>
      <EnTetePage surtitre="Services" titre={SERVICES.titre} introduction={SERVICES.introduction}>
        <BoutonLien href={wa ?? "/liste-attente"} externe={Boolean(wa)} taille="lg" fleche>
          {SERVICES.libelleDevis}
        </BoutonLien>
      </EnTetePage>
      <Section titreId="titre-liste-services">
        <h2 id="titre-liste-services" className="sr-only">
          Les services
        </h2>
        <RevealGroup as="ul" enfantAs="li" decalage={80} className="max-w-[60rem]">
          {SERVICES.elements.map((el) => (
            <div key={el.titre} className="grid grid-cols-[28px_1fr] gap-4 border-b border-linen py-6">
              <Icone nom={el.icone} taille={22} className="mt-1 text-forest" />
              <div>
                <h3 className="text-h3">{el.titre}</h3>
                <p className="mt-1 text-ink-soft">{el.texte}</p>
              </div>
            </div>
          ))}
        </RevealGroup>
        <Reveal className="mt-8">
          <p className="text-ink-soft">{SERVICES.mention}</p>
        </Reveal>
      </Section>
    </>
  );
}
