import type { ReactNode } from "react";
import type { IconeNom } from "@/components/icones";
import { cn } from "@/lib/utils";

export interface Lien {
  libelle: string;
  href: string;
}

export interface ElementIcone {
  icone: IconeNom;
  titre: string;
  texte: string;
}

export interface ImageSource {
  src: string;
  alt: string;
  largeur: number;
  hauteur: number;
}

export type TonSection = "paper" | "sand" | "sombre";

/** Surtitre de section : numéro facultatif et libellé court, en capitales espacées. */
export interface SurtitreSection {
  numero?: string;
  libelle: string;
}

/**
 * Texte enrichi minimal pour les titres : un passage entre astérisques devient un mot clé
 * en italique Fraunces (`Tout au *même endroit*.`). Aucun autre balisage.
 */
export function texteRiche(texte: string): ReactNode {
  if (!texte.includes("*")) return texte;
  return texte.split(/(\*[^*]+\*)/g).map((part, i) =>
    part.startsWith("*") && part.endsWith("*") && part.length > 2 ? <em key={i}>{part.slice(1, -1)}</em> : part,
  );
}

/** Retire les astérisques (texte brut : métadonnées, attributs). */
export function textePlat(texte: string): string {
  return texte.replaceAll("*", "");
}

export function Surtitre({ numero, libelle, surSombre, className }: SurtitreSection & { surSombre?: boolean; className?: string }) {
  return (
    <p className={cn("surtitre flex items-center gap-3", surSombre ? "text-mist" : "text-ink-soft", className)}>
      {numero ? <span className={surSombre ? "text-sprout" : "text-forest"}>{numero}</span> : null}
      <span aria-hidden="true" className={cn("h-px w-8", surSombre ? "bg-forest" : "bg-linen")} />
      <span>{libelle}</span>
    </p>
  );
}

/** Enveloppe de section : fond, rythme vertical 64, 96 ou 128 px, conteneur de 1200 px. */
export function Section({
  id,
  ton = "paper",
  titreId,
  className,
  children,
}: {
  id?: string;
  ton?: TonSection;
  /** Identifiant du titre h2, pour aria-labelledby. */
  titreId?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={titreId}
      className={cn(
        "relative py-[var(--section-y)]",
        ton === "paper" && "bg-paper text-ink",
        ton === "sand" && "bg-sand text-ink",
        ton === "sombre" && "on-dark texture-encre text-paper",
        className,
      )}
    >
      <div className="container-page relative isolate">{children}</div>
    </section>
  );
}

export function TitreSection({
  id,
  children,
  className,
  surtitre,
  surSombre,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  surtitre?: SurtitreSection;
  surSombre?: boolean;
}) {
  const titre = (
    <h2 id={id} className={cn("text-h2 max-w-[22ch]", className)}>
      {typeof children === "string" ? texteRiche(children) : children}
    </h2>
  );
  if (!surtitre) return titre;
  return (
    <>
      <Surtitre {...surtitre} surSombre={surSombre} className="mb-5" />
      {titre}
    </>
  );
}
