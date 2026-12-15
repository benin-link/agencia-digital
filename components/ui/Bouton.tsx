import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn, prechargement } from "@/lib/utils";
import { ArrowRight, Loader2 } from "@/components/icones";

export type VarianteBouton = "primaire" | "secondaire" | "contour" | "texte";
export type TailleBouton = "md" | "lg";

interface OptionsStyle {
  variante?: VarianteBouton;
  taille?: TailleBouton;
  pleineLargeur?: boolean;
  /** À activer sur fond vert profond ou vert encre (contour et texte passent en beige). */
  surSombre?: boolean;
}

/** Classes d'un bouton : rayon 6 px, jamais de pilule (DESIGN.md 7.1). */
export function classesBouton({
  variante = "primaire",
  taille = "md",
  pleineLargeur,
  surSombre,
}: OptionsStyle = {}) {
  return cn(
    "group/bouton inline-flex select-none items-center justify-center gap-2 rounded-sm text-base font-semibold",
    "transition-[background-color,border-color,color,transform,scale] duration-[180ms] ease-[var(--ease-standard)]",
    "active:scale-[0.97] active:duration-100",
    "disabled:cursor-default disabled:pointer-events-none aria-disabled:cursor-default aria-disabled:pointer-events-none",
    variante === "texte" ? "min-h-11 px-1" : taille === "lg" ? "h-[52px] px-7" : "h-11 px-5",
    variante === "primaire" &&
      "border border-transparent bg-leaf text-ink hover:-translate-y-px hover:bg-sprout disabled:bg-linen disabled:text-ink-pale aria-disabled:bg-linen aria-disabled:text-ink-pale",
    variante === "secondaire" &&
      "border border-transparent bg-forest text-cream hover:bg-deep disabled:bg-linen disabled:text-ink-pale aria-disabled:bg-linen aria-disabled:text-ink-pale",
    variante === "contour" &&
      (surSombre
        ? "border-[1.5px] border-cream text-cream hover:bg-cream/10 active:bg-cream/20 disabled:border-linen/60 disabled:text-linen/60"
        : "border-[1.5px] border-ink text-ink hover:bg-sand active:bg-linen disabled:border-stem disabled:text-stem aria-disabled:border-stem aria-disabled:text-stem"),
    variante === "texte" &&
      (surSombre
        ? "text-sprout underline decoration-1 underline-offset-[3px] hover:decoration-2"
        : "text-meadow underline decoration-1 underline-offset-[3px] hover:decoration-2 disabled:text-ink-pale aria-disabled:text-ink-pale"),
    pleineLargeur && "w-full",
  );
}

function Fleche() {
  return (
    <ArrowRight
      size={18}
      strokeWidth={1.75}
      aria-hidden="true"
      className="transition-transform duration-[180ms] ease-[var(--ease-standard)] group-hover/bouton:translate-x-0.5"
    />
  );
}

export interface BoutonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    OptionsStyle {
  /** Affiche la flèche à droite (18 px, glisse de 2 px au survol). */
  fleche?: boolean;
  /** Remplace la flèche par un indicateur de chargement. Le libellé est conservé, le bouton n'est pas cliquable. */
  chargement?: boolean;
}

export function Bouton({
  variante,
  taille,
  pleineLargeur,
  surSombre,
  fleche,
  chargement,
  className,
  children,
  disabled,
  type = "button",
  ...reste
}: BoutonProps) {
  return (
    <button
      type={type}
      disabled={disabled || chargement}
      aria-busy={chargement || undefined}
      className={cn(classesBouton({ variante, taille, pleineLargeur, surSombre }), className)}
      {...reste}
    >
      {children}
      {chargement ? (
        <Loader2 size={18} strokeWidth={1.75} aria-hidden="true" className="animate-spin" />
      ) : fleche ? (
        <Fleche />
      ) : null}
    </button>
  );
}

export interface BoutonLienProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">,
    OptionsStyle {
  href: string;
  fleche?: boolean;
  /** Lien vers un site extérieur (wa.me, réseaux) : balise a simple, ouverture dans un nouvel onglet. */
  externe?: boolean;
  children: ReactNode;
}

/** Même apparence que Bouton, pour une navigation (balise a). */
export function BoutonLien({
  variante,
  taille,
  pleineLargeur,
  surSombre,
  fleche,
  externe,
  className,
  children,
  href,
  ...reste
}: BoutonLienProps) {
  const classes = cn(classesBouton({ variante, taille, pleineLargeur, surSombre }), className);
  if (externe) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...reste}>
        {children}
        {fleche ? <Fleche /> : null}
      </a>
    );
  }
  return (
    <Link href={href} prefetch={prechargement(href)} className={classes} {...reste}>
      {children}
      {fleche ? <Fleche /> : null}
    </Link>
  );
}
