"use client";

import { Children, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useRevelation } from "./hooks";

export interface RevealGroupProps {
  children: ReactNode;
  className?: string;
  /** Classe appliquée à chaque enfant enveloppé. */
  classeEnfant?: string;
  as?: "div" | "ul" | "ol" | "section";
  /** Balise de chaque enfant (li dans une liste). */
  enfantAs?: "div" | "li";
  /** Décalage entre enfants en ms (60 à 80), 6 enfants décalés au maximum. */
  decalage?: number;
  /** Durée de chaque apparition en ms. */
  duree?: number;
  /** Translation de départ en px (16 maximum, 0 pour un fondu seul). */
  distance?: number;
}

/**
 * Révèle ses enfants un à un, une seule fois, quand le groupe entre dans le viewport.
 * Le groupe est observé une seule fois : un seul déclenchement par groupe.
 * Même garanties que Reveal : rien n'est caché sans JavaScript, sous prefers-reduced-motion,
 * ni si le groupe est déjà à l'écran au montage.
 */
export function RevealGroup({
  children,
  className,
  classeEnfant,
  as = "div",
  enfantAs = "div",
  decalage = 70,
  duree = 560,
  distance = 16,
}: RevealGroupProps) {
  const ref = useRef<HTMLElement>(null);
  useRevelation(ref);
  const Groupe = as as ElementType;
  const Enfant = enfantAs as ElementType;
  const d = Math.min(Math.max(distance, 0), 16);

  return (
    <Groupe ref={ref} className={cn("revelation-groupe", className)}>
      {Children.toArray(children).map((enfant, i) => {
        const style = {
          "--rev-distance": `${d}px`,
          "--rev-delai": `${Math.min(i, 5) * decalage}ms`,
          "--rev-duree": `${duree}ms`,
        } as CSSProperties;
        return (
          <Enfant key={i} style={style} className={cn("revelation-enfant", classeEnfant)}>
            {enfant}
          </Enfant>
        );
      })}
    </Groupe>
  );
}
