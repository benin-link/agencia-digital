import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type VarianteBadge =
  | "neutre"
  | "vert"
  | "ocre"
  | "succes"
  | "erreur"
  | "alerte"
  | "information";

const STYLES: Record<VarianteBadge, string> = {
  neutre: "bg-sand text-ink",
  vert: "bg-forest text-cream",
  ocre: "bg-sun text-ink",
  succes: "bg-success-bg text-success",
  erreur: "bg-danger-bg text-danger",
  alerte: "bg-warning-bg text-warning",
  information: "bg-info-bg text-info",
};

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variante?: VarianteBadge;
  /** Icône Lucide de 14 px, optionnelle. */
  icone?: ReactNode;
}

/** Hauteur 24 px, rayon 4 px, capitales, jamais de pilule, non interactif (DESIGN.md 7.4). */
export function Badge({ variante = "neutre", icone, className, children, ...reste }: BadgeProps) {
  return (
    <span
      className={cn(
        "badge inline-flex h-6 items-center gap-1 rounded-xs px-2 text-[0.8125rem] font-semibold uppercase leading-none tracking-[0.06em]",
        STYLES[variante],
        className,
      )}
      {...reste}
    >
      {icone}
      {children}
    </span>
  );
}

/** Marque tout contenu de démonstration. Le libellé vient de la copie (COPY.md : « Exemple »). */
export function BadgeExemple({ libelle = "Exemple", className }: { libelle?: string; className?: string }) {
  return (
    <Badge variante="neutre" className={cn("border border-linen", className)}>
      {libelle}
    </Badge>
  );
}

/** Marque un prix ou une information non définitive (COPY.md : « Provisoire »). */
export function BadgeProvisoire({ libelle = "Provisoire", className }: { libelle?: string; className?: string }) {
  return (
    <Badge variante="alerte" className={className}>
      {libelle}
    </Badge>
  );
}
