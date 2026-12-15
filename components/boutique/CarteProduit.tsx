import type { CSSProperties } from "react";
import Link from "next/link";
import { libellePrix } from "@/lib/prix";
import { ImageIcon } from "@/components/icones";
import { BoutonAjouter } from "./Panier";

export function CarteProduit({
  slug,
  boutiqueId,
  produit,
  image,
  modeRendezVous,
  estDemo,
  rang = 0,
}: {
  slug: string;
  boutiqueId: string;
  produit: {
    id: string;
    nom: string;
    description: string | null;
    prix: number | null;
    duree_minutes: number | null;
  };
  image: string | null;
  modeRendezVous: boolean;
  estDemo: boolean;
  rang?: number;
}) {
  return (
    <div
      className="survol h-full"
      style={{ "--d": `${-rang * 5}s` } as CSSProperties}
    >
      <article className="group flex flex-col overflow-hidden rounded-lg border border-linen bg-cream transition-[transform,box-shadow,border-color] duration-[180ms] ease-[var(--ease-standard)] hover:-translate-y-0.5 hover:border-stem hover:shadow-2 motion-reduce:hover:translate-y-0">
        <div className="relative aspect-square overflow-hidden bg-sand sm:aspect-[4/3]">
          {image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={image}
              alt={produit.nom}
              loading="lazy"
              className="size-full object-cover transition-transform duration-[320ms] ease-[var(--ease-standard)] group-hover:scale-[1.03] motion-reduce:group-hover:scale-100"
            />
          ) : (
            <div className="grille-filets flex size-full items-center justify-center text-stem">
              <ImageIcon size={28} strokeWidth={1.5} aria-hidden="true" />
            </div>
          )}
          {estDemo ? (
            <span className="badge absolute left-2 top-2 rounded-xs bg-cream px-2 py-1 text-[0.8125rem] font-semibold uppercase tracking-[0.06em]">
              Exemple
            </span>
          ) : null}
        </div>
        <div className="flex flex-1 flex-col gap-1.5 p-3 sm:gap-2 sm:p-4">
          <h3 className="font-display text-lg leading-snug font-semibold sm:text-xl">
            <Link
              href={`/b/${slug}/p/${produit.id}`}
              className="hover:underline underline-offset-[3px]"
            >
              {produit.nom}
            </Link>
          </h3>
          <p className="text-sm font-semibold tabular-nums sm:text-base">
            {libellePrix(produit.prix)}
            {produit.duree_minutes ? (
              <span className="font-normal text-ink-soft">{` · ${produit.duree_minutes} min`}</span>
            ) : null}
          </p>
          {produit.description ? (
            <p className="line-clamp-2 text-sm text-ink-soft">
              {produit.description}
            </p>
          ) : null}
          <div className="mt-auto pt-2">
            {modeRendezVous ? (
              <a
                href="#rendez-vous"
                className="inline-flex min-h-11 items-center font-semibold text-meadow underline underline-offset-[3px]"
              >
                Demander un rendez-vous
              </a>
            ) : (
              <BoutonAjouter
                boutiqueId={boutiqueId}
                produitId={produit.id}
                nom={produit.nom}
              />
            )}
          </div>
        </div>
      </article>
    </div>
  );
}
