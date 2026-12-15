import { BoutonLien } from "@/components/ui/Bouton";
import type { Lien } from "./Section";
import { Magnetique } from "@/components/motion/Magnetique";
import { Hero3D } from "@/components/three/Hero3D";

export interface HeroProps {
  /** Titre h1. Un seul titre display par page. */
  titre: string;
  /** Un mot du titre à souligner en vert vif (tracé SVG). */
  motCle?: string;
  sousTitre: string;
  ctaPrincipal: Lien;
  ctaSecondaire: Lien;
  /** Ligne sous les boutons. */
  ligne?: string;
  /** Petit libellé en capitales au-dessus du titre. */
  surtitre?: string;
  /** Légende de la scène (maquette d'exemple), par exemple « Boutique d'exemple, créée pour la démonstration. » */
  legendeScene: string;
  /** Ce que montre la scène, en trois temps (bureau seulement, sous les boutons). */
  parcours?: string[];
}

function nettoyer(mot: string) {
  return mot.replace(/[.,;:!?]/g, "").toLowerCase();
}

/**
 * Hero. Séquence en CSS pur (visible sans JavaScript, terminée en 1,6 s environ) : titre mot par mot
 * (montée de 16 px), sous-titre et boutons à 80 ms d'écart, téléphone puis bulle du message,
 * soulignement tracé sous le mot clé (en italique). Sous prefers-reduced-motion : tout est affiché immédiatement.
 * La vraie photo (PhotoSlot) est placée plus bas, dans la section des deux voies.
 */
export function Hero({
  titre,
  motCle,
  sousTitre,
  ctaPrincipal,
  ctaSecondaire,
  ligne,
  surtitre,
  legendeScene,
}: HeroProps) {
  const mots = titre.split(" ");
  const pas = 110; // ms entre deux mots
  const debut = 150; // ms avant le premier mot
  const finTitre = debut + mots.length * pas + 700;

  return (
    <section className="relative isolate overflow-hidden border-b border-linen bg-paper lg:min-h-[calc(100svh-4.5rem)]">
      {/* Affiche : la scène 3D occupe la droite du premier écran (bandeau en haut sur téléphone) et passe derrière le texte. */}
      <div className="relative z-0 h-[min(46svh,26rem)] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[56%]">
        <Hero3D
          poster="/images/hero-poster.webp"
          description="Animation 3D : une boutique d'exemple s'assemble autour d'un téléphone, avec ses produits d'exemple, ses couleurs, un message WhatsApp de commande, puis passe en ligne."
        />
        <p className="absolute bottom-3 right-4 hidden max-w-[22rem] text-right text-[0.6875rem] leading-snug text-ink-soft lg:block">
          {legendeScene}
        </p>
      </div>

      <div className="container-page relative z-10 -mt-2 pb-10 lg:absolute lg:inset-0 lg:mt-0 lg:flex lg:items-center lg:pb-0">
        <div className="lg:max-w-[min(36rem,48%)] lg:py-10">
          {surtitre ? (
            <p className="hero-monte surtitre mb-6 flex items-center gap-3 text-forest">
              <span aria-hidden="true" className="hero-losange size-2 shrink-0 rotate-45 bg-leaf" />
              {surtitre}
            </p>
          ) : null}

          <h1 className="titre-hero max-w-[17ch] font-display text-[clamp(2.5rem,1.3rem+3.7vw,4.5rem)] leading-[1.02] font-semibold tracking-[-0.022em] text-ink [text-wrap:balance] lg:max-w-none [&_em]:text-meadow">
            {mots.map((mot, i) => {
              const cle = motCle !== undefined && nettoyer(mot) === motCle.toLowerCase();
              return (
                <span key={`${mot}-${i}`}>
                  <span className="hero-masque">
                    <span className="hero-masque-mot" style={{ animationDelay: `${debut + i * pas}ms` }}>
                      {cle ? <em>{mot}</em> : mot}
                    </span>
                    {cle ? (
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 100 12"
                        preserveAspectRatio="none"
                        className="absolute -bottom-0.5 left-0 h-3 w-full overflow-visible"
                      >
                        <path
                          d="M2 8 C 28 2, 55 11, 98 4"
                          pathLength={1}
                          fill="none"
                          stroke="var(--color-leaf)"
                          strokeWidth={3.5}
                          strokeLinecap="round"
                          className="hero-trace"
                          style={{ animationDelay: `${finTitre}ms`, animationDuration: "900ms" }}
                        />
                      </svg>
                    ) : null}
                  </span>
                  {i < mots.length - 1 ? " " : null}
                </span>
              );
            })}
          </h1>

          <p
            className="hero-monte mt-7 max-w-[38ch] border-l-2 border-leaf pl-5 text-lead leading-[1.6] text-ink-soft"
            style={{ animationDelay: `${finTitre - 300}ms` }}
          >
            {sousTitre}
          </p>

          <div
            className="hero-monte mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4"
            style={{ animationDelay: `${finTitre - 100}ms` }}
          >
            <Magnetique>
              <BoutonLien href={ctaPrincipal.href} taille="lg" fleche>
                {ctaPrincipal.libelle}
              </BoutonLien>
            </Magnetique>
            <BoutonLien href={ctaSecondaire.href} taille="lg" variante="contour">
              {ctaSecondaire.libelle}
            </BoutonLien>
          </div>

          {ligne ? (
            <p
              className="hero-monte mt-7 flex items-start gap-2.5 text-sm font-medium text-ink"
              style={{ animationDelay: `${finTitre + 100}ms` }}
            >
              <svg aria-hidden="true" viewBox="0 0 16 16" className="mt-0.5 size-4 shrink-0 text-meadow">
                <path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>{ligne}</span>
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
