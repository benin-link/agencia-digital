import { Contact } from "@/components/marketing/Contact";
import { Reveal } from "@/components/motion/Reveal";
import { Section, TitreSection } from "@/components/marketing/Section";
import { BoutonLien } from "@/components/ui/Bouton";
import { CONTACT_TEXTES, coordonnees, lienWhatsApp } from "@/content/contact";

/** Section contact. Sans numéro officiel, le bouton WhatsApp disparaît et un lien vers la liste d'attente prend sa place. */
export function SectionContact({ titre }: { titre: string }) {
  const wa = lienWhatsApp();
  if (wa) {
    return (
      <Contact
        titre={titre}
        texte={CONTACT_TEXTES.texte}
        coordonnees={coordonnees()}
        boutonWhatsApp={{ libelle: CONTACT_TEXTES.libelleWhatsApp, href: wa }}
      />
    );
  }
  const lignes = coordonnees().filter((c) => c.valeur.trim().length > 0);
  return (
    <Section id="contact" titreId="titre-contact">
      <Reveal className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <TitreSection id="titre-contact">{titre}</TitreSection>
          <p className="mt-6 text-lead text-ink-soft">{CONTACT_TEXTES.texte}</p>
          <div className="mt-8">
            <BoutonLien href="/liste-attente" taille="lg" fleche>
              {CONTACT_TEXTES.libelleListe}
            </BoutonLien>
          </div>
        </div>
        <p className="text-ink-soft lg:col-span-4 lg:col-start-9 lg:pt-3">
          {lignes.map((c) => `${c.libelle} : ${c.valeur}`).join(". ")}
        </p>
      </Reveal>
    </Section>
  );
}
