import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface CarteProps extends HTMLAttributes<HTMLElement> {
  as?: "div" | "article" | "li" | "section";
  /** Carte entièrement cliquable : bordure forêt, ombre et remontée de 2 px au survol (180 ms). */
  cliquable?: boolean;
  /** Bordure de 2 px forêt. */
  selectionnee?: boolean;
  /** Squelette fixe (bloc sable, sans animation de shimmer). */
  chargement?: boolean;
  children?: ReactNode;
}

/** Surface crème, bordure lin 1 px, rayon 8 px, padding 24 px (DESIGN.md 7.2). */
export function Carte({
  as: Balise = "div",
  cliquable,
  selectionnee,
  chargement,
  className,
  children,
  ...reste
}: CarteProps) {
  return (
    <Balise
      aria-busy={chargement || undefined}
      className={cn(
        "relative rounded-md border bg-cream p-6 shadow-1",
        selectionnee ? "border-2 border-forest" : "border-linen",
        cliquable &&
          "transition-[border-color,box-shadow,transform] duration-[180ms] ease-[var(--ease-standard)] hover:-translate-y-0.5 hover:border-forest hover:shadow-2 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-forest",
        chargement && "border-sand bg-sand shadow-none",
        className,
      )}
      {...reste}
    >
      {chargement ? <div className="min-h-24" aria-hidden="true" /> : children}
    </Balise>
  );
}

/** Titre de carte : Fraunces h3, toujours en premier. */
export function CarteTitre({
  children,
  className,
  niveau: Niveau = "h3",
}: {
  children: ReactNode;
  className?: string;
  niveau?: "h2" | "h3" | "h4";
}) {
  return <Niveau className={cn("text-h3 text-ink", className)}>{children}</Niveau>;
}
