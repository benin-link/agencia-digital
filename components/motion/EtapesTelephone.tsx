"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Telephone } from "@/components/marketing/Telephone";
import { cn } from "@/lib/utils";

export interface Etape {
  titre: string;
  texte: string;
}

/**
 * Étapes numérotées 01 à 04 et téléphone collant (grand écran) dont l'écran suit l'étape lue.
 * Seule animation du site liée à la lecture : rien ne se déplace avec le défilement, seul l'écran
 * affiché change par fondu de 320 ms (instantané sous prefers-reduced-motion). Pas de parallaxe,
 * pas de défilement forcé. Sans JavaScript : l'écran de l'étape 1 reste affiché.
 */
export function EtapesTelephone({
  etapes,
  ecrans,
  descriptionTelephone,
}: {
  etapes: Etape[];
  /** Un écran par étape (rendu serveur). */
  ecrans: ReactNode[];
  /** Description accessible du téléphone. */
  descriptionTelephone: string;
}) {
  const [actif, setActif] = useState(0);
  const liste = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = liste.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;
    const items = Array.from(el.querySelectorAll<HTMLElement>("[data-etape]"));
    const observateur = new IntersectionObserver(
      (entrees) => {
        for (const e of entrees) {
          if (e.isIntersecting) setActif(Number((e.target as HTMLElement).dataset.etape));
        }
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );
    items.forEach((i) => observateur.observe(i));
    return () => observateur.disconnect();
  }, []);

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <ol ref={liste} className="border-t border-ink lg:col-span-7">
        {etapes.map((etape, i) => (
          <li
            key={etape.titre}
            data-etape={i}
            className="grid grid-cols-[4.5rem_1fr] gap-4 border-b border-linen py-5 md:grid-cols-[7rem_1fr] md:gap-6 lg:py-9"
          >
            <span
              aria-hidden="true"
              className={cn(
                "font-display text-[3.5rem] font-light leading-[0.9] transition-colors duration-[320ms] md:text-[5.5rem]",
                actif === i ? "text-meadow" : "text-stem",
              )}
              style={{ fontVariationSettings: '"SOFT" 100, "opsz" 144' }}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="pt-1 md:pt-3">
              <h3 className="text-h3 text-ink">
                <span className="sr-only">{`${i + 1}. `}</span>
                {etape.titre}
              </h3>
              <p className="mt-2 text-ink-soft">{etape.texte}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="hidden lg:col-span-5 lg:block">
        {/* Cadre (environ 30 rem) centré verticalement dans la fenêtre, jamais sous l'en-tête (6 rem). */}
        <div className="sticky top-[max(6rem,calc(50vh-15rem))] flex justify-center rounded-lg border border-linen bg-sand/60 py-6">
          <Telephone description={descriptionTelephone} className="w-[14rem]">
            {ecrans.map((ecran, i) => (
              <div key={i} data-actif={actif === i ? "oui" : "non"} className="ecran-etape absolute inset-0">
                {ecran}
              </div>
            ))}
          </Telephone>
        </div>
      </div>
    </div>
  );
}
