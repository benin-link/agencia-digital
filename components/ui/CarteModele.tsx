import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Badge, BadgeExemple } from "@/components/ui/Badge";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { ApercuBoutique } from "@/components/marketing/Telephone";
import { ArrowUpRight, Check } from "@/components/icones";

export interface CarteModeleProps {
  nom: string;
  /** Métier cible, par exemple « Couture, mode ». */
  metier: string;
  href: string;
  /** Texte du lien (« Voir le modèle »). */
  libelleLien: string;
  /** Deux étiquettes neutres au maximum. */
  etiquettes?: string[];
  /** Vraie capture ou photo. Absente : un PhotoSlot « Capture à fournir » est affiché. */
  image?: { src: string; alt: string; largeur: number; hauteur: number };
  /** Libellé de la marque « exemple » (COPY.md : « Exemple »). Toujours affichée : un modèle est un exemple. */
  libelleExemple: string;
  /** Légende de l'emplacement quand l'image est absente. */
  legendeImageAbsente: string;
  /** Description de la capture attendue, utilisée par l'emplacement. */
  descriptionImage?: string;
  /** Slug du métier : aperçu de boutique dessiné en CSS (palette du métier) quand l'image est absente. */
  apercu?: string;
  /** Carte posée sur fond vert sombre : bordure ocre au survol, anneau de focus ocre. */
  surSombre?: boolean;
  selectionne?: boolean;
  /** Libellé accessible de l'état sélectionné. */
  libelleSelectionne?: string;
  className?: string;
}

/**
 * Carte modèle (DESIGN.md 7.6) : toujours marquée « exemple ». Carte entièrement cliquable par un seul lien
 * englobant (::after). Survol : zoom de l'image à 1.03 en 320 ms (supprimé sous prefers-reduced-motion),
 * bordure ocre ou forêt, lien souligné.
 */
export function CarteModele({
  nom,
  metier,
  href,
  libelleLien,
  etiquettes = [],
  image,
  libelleExemple,
  legendeImageAbsente,
  descriptionImage,
  apercu,
  surSombre,
  selectionne,
  libelleSelectionne,
  className,
}: CarteModeleProps) {
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col gap-3 rounded-lg border bg-cream p-2.5 text-ink sm:gap-4 sm:p-4",
        "transition-[border-color,transform,box-shadow] duration-[320ms] ease-[var(--ease-standard)]",
        "hover:-translate-y-1 hover:shadow-2 motion-reduce:hover:translate-y-0",
        "has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2",
        surSombre
          ? "border-linen hover:border-sun has-[a:focus-visible]:outline-sun"
          : "border-linen hover:border-forest has-[a:focus-visible]:outline-forest",
        selectionne && "border-2 border-leaf",
        className,
      )}
    >
      <div className="relative overflow-hidden rounded-md">
        <div className="transition-transform duration-[320ms] ease-[var(--ease-standard)] group-hover:scale-[1.03] motion-reduce:group-hover:scale-100">
          {image ? (
            <Image
              src={image.src}
              alt={image.alt}
              width={image.largeur}
              height={image.hauteur}
              sizes="(min-width: 64rem) 25vw, (min-width: 40rem) 50vw, 100vw"
              className="aspect-[4/3] w-full object-cover"
            />
          ) : apercu ? (
            <ApercuBoutique metier={apercu} />
          ) : (
            <PhotoSlot ratio="4/3" prefixe={legendeImageAbsente} description={descriptionImage ?? nom} className="rounded-md" />
          )}
        </div>
        <div className="absolute left-2 top-2">
          <BadgeExemple libelle={libelleExemple} className="bg-cream" />
        </div>
        {selectionne ? (
          <span className="absolute right-2 top-2 flex size-6 items-center justify-center rounded-xs bg-leaf text-ink">
            <Check size={16} strokeWidth={2} aria-hidden="true" />
            {libelleSelectionne ? <span className="sr-only">{libelleSelectionne}</span> : null}
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col gap-1.5 px-1 sm:gap-2">
        <h3 className="text-lg leading-tight sm:text-xl">{nom}</h3>
        <p className="hidden text-sm text-ink-soft sm:block">{metier}</p>
        {etiquettes.length > 0 ? (
          <ul className="flex flex-wrap gap-2">
            {etiquettes.slice(0, 2).map((e) => (
              <li key={e}>
                <Badge variante="neutre">{e}</Badge>
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      <Link
        href={href}
        className="inline-flex min-h-11 items-center gap-1.5 self-start px-1 text-sm font-semibold text-meadow sm:text-base underline-offset-[3px] outline-none after:absolute after:inset-0 after:content-[''] group-hover:underline"
      >
        {libelleLien}
        <ArrowUpRight
          size={18}
          strokeWidth={1.75}
          aria-hidden="true"
          className="transition-transform duration-[180ms] ease-[var(--ease-standard)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
        <span className="sr-only">{` : ${nom}`}</span>
      </Link>
    </article>
  );
}
