import { Reveal } from "@/components/motion/Reveal";
import { BoutonLien } from "@/components/ui/Bouton";
import { Section, TitreSection, type Lien } from "./Section";

export interface CoordonneeContact {
  libelle: string;
  /** Valeur vide : la ligne n'est pas affichée (coordonnée pas encore décidée). */
  valeur: string;
  href?: string;
}

export interface ContactProps {
  titre: string;
  texte: string;
  coordonnees: CoordonneeContact[];
  /** Bouton WhatsApp : absent tant que le numéro officiel n'est pas renseigné. */
  boutonWhatsApp?: Lien;
}

export function Contact({ titre, texte, coordonnees, boutonWhatsApp }: ContactProps) {
  const affichees = coordonnees.filter((c) => c.valeur.trim().length > 0);
  return (
    <Section id="contact" titreId="titre-contact">
      <div className="grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-6">
          <TitreSection id="titre-contact">{titre}</TitreSection>
          <p className="mt-6 text-lead text-ink-soft">{texte}</p>
          {boutonWhatsApp ? (
            <div className="mt-8">
              <BoutonLien href={boutonWhatsApp.href} externe taille="lg" fleche>
                {boutonWhatsApp.libelle}
              </BoutonLien>
            </div>
          ) : null}
        </Reveal>
        {affichees.length > 0 ? (
          <Reveal className="lg:col-span-5 lg:col-start-8" rang={1}>
            <dl className="divide-y divide-linen border-y border-linen">
              {affichees.map((c) => (
                <div key={c.libelle} className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr]">
                  <dt className="font-semibold text-ink">{c.libelle}</dt>
                  <dd className="text-ink-soft">
                    {c.href ? (
                      <a href={c.href} className="text-meadow underline underline-offset-[3px] hover:decoration-2">
                        {c.valeur}
                      </a>
                    ) : (
                      c.valeur
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        ) : null}
      </div>
    </Section>
  );
}
