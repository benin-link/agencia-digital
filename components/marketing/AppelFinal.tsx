import { Reveal } from "@/components/motion/Reveal";
import { BoutonLien } from "@/components/ui/Bouton";
import { Surtitre, texteRiche, type Lien } from "./Section";

export interface AppelFinalProps {
  surtitre?: string;
  titre: string;
  texte?: string;
  principal: Lien;
  secondaire?: Lien;
}

/**
 * Appel final : grande bande vert encre texturée, très grand titre éditorial, deux boutons.
 * Une seule révélation (découpe nette), rien d'autre ne bouge.
 */
export function AppelFinal({ surtitre, titre, texte, principal, secondaire }: AppelFinalProps) {
  return (
    <section aria-labelledby="titre-appel-final" className="on-dark texture-encre relative overflow-hidden border-t border-forest text-paper">
      <div className="container-page relative isolate py-16 md:py-24 lg:py-28">
        <Reveal>
          {surtitre ? <Surtitre libelle={surtitre} surSombre className="mb-6" /> : null}
          <h2 id="titre-appel-final" className="max-w-[18ch] text-[clamp(2.5rem,1.4rem+4.6vw,5rem)] leading-[1.02]">
            {texteRiche(titre)}
          </h2>
          <div className="mt-10 grid gap-8 border-t border-forest pt-8 lg:grid-cols-12 lg:items-center">
            {texte ? <p className="text-lead text-mist lg:col-span-6">{texte}</p> : null}
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4 lg:col-span-6 lg:justify-end">
              <BoutonLien href={principal.href} taille="lg" fleche>
                {principal.libelle}
              </BoutonLien>
              {secondaire ? (
                <BoutonLien href={secondaire.href} taille="lg" variante="contour" surSombre>
                  {secondaire.libelle}
                </BoutonLien>
              ) : null}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
