import Link from "next/link";
import type { ReactNode } from "react";
import { PauseGlobale } from "@/components/motion/PauseGlobale";

export interface ColonnePied {
  titre: string;
  liens: { libelle: string; href: string }[];
}

export interface PiedDePageProps {
  nom: string;
  logo?: ReactNode;
  description: string;
  colonnes: ColonnePied[];
  /** Mention sur les prix (« Les prix affichés sont des prix de départ provisoires »). */
  mentionPrix?: string;
  /** Ligne de fin, année comprise (calculée par la page). */
  ligneFin: string;
  libelleNavigation: string;
}

/** Pied de page sur vert encre. Pas de réseaux sociaux affichés sans lien réel : ils se passent dans une colonne. */
export function PiedDePage({
  nom,
  logo,
  description,
  colonnes,
  mentionPrix,
  ligneFin,
  libelleNavigation,
}: PiedDePageProps) {
  return (
    <footer className="on-dark texture-encre overflow-hidden border-t border-forest text-paper">
      <div className="container-page pt-12 md:pt-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-2xl font-semibold">{logo ?? nom}</p>
            <p className="mt-4 text-mist">{description}</p>
          </div>
          <nav aria-label={libelleNavigation} className="md:col-span-7">
            <div className="grid grid-cols-2 border-l border-t border-forest sm:grid-cols-3">
              {colonnes.map((col, i) => (
                <div
                  key={col.titre}
                  className={`border-b border-r border-forest p-5${
                    i === colonnes.length - 1 && colonnes.length % 2 === 1 ? " col-span-2 sm:col-span-1" : ""
                  }`}
                >
                  <h2 className="surtitre text-sprout">{col.titre}</h2>
                  <ul className="mt-3 flex flex-col">
                    {col.liens.map((lien) => (
                      <li key={lien.href}>
                        <Link href={lien.href} className="inline-flex min-h-11 items-center text-paper">
                          <span className="lien-trace">{lien.libelle}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </nav>
        </div>
        {/* Grand nom de marque, décoratif (le nom est déjà lu plus haut). */}
        <p
          aria-hidden="true"
          className="mt-8 select-none break-words font-display text-[clamp(2.25rem,8.6vw,7.25rem)] font-semibold leading-[0.95] text-forest md:mt-8"
          style={{ fontVariationSettings: '"SOFT" 100, "opsz" 144' }}
        >
          {nom}
        </p>
      </div>
      <div className="border-t border-forest">
        <div className="container-page flex flex-col gap-2 py-6 text-sm text-mist md:flex-row md:justify-between md:gap-8">
          <p>{ligneFin}</p>
          {mentionPrix ? <p className="md:text-right">{mentionPrix}</p> : null}
          <PauseGlobale />
        </div>
      </div>
    </footer>
  );
}
