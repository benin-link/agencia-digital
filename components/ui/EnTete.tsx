"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn, prechargement } from "@/lib/utils";
import { BoutonLien } from "@/components/ui/Bouton";
import { Menu, X } from "@/components/icones";

export interface LienNav {
  libelle: string;
  href: string;
}

export interface EnTeteProps {
  /** Nom affiché comme logo tant qu'aucun logo n'est fourni. */
  nom: string;
  logo?: ReactNode;
  liens: LienNav[];
  cta: LienNav;
  lienSecondaire?: LienNav;
  libelleMenu: string;
  libelleFermerMenu: string;
  libelleNavigation: string;
  /** Lien d'évitement vers le contenu (la page doit porter id="contenu" sur son main). */
  libelleEvitement: string;
}

function estActif(pathname: string, href: string) {
  if (href.includes("#")) return false;
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * En-tête fixe, sans effet de réduction. Lien actif : soulignement vert vif de 2 px (scaleX, 180 ms).
 * Sur mobile le menu est un <details> : il s'ouvre même sans JavaScript.
 */
export function EnTete({
  nom,
  logo,
  liens,
  cta,
  lienSecondaire,
  libelleMenu,
  libelleFermerMenu,
  libelleNavigation,
  libelleEvitement,
}: EnTeteProps) {
  const pathname = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  const [masque, setMasque] = useState(false);

  /* Se masque quand on descend (après 240 px), revient dès qu'on remonte ; reste visible si le menu est ouvert ou si le focus est dedans. */
  useEffect(() => {
    let dernier = window.scrollY;
    const surDefil = () => {
      const y = window.scrollY;
      const dedans = menu.current?.open || document.activeElement?.closest("header");
      if (dedans) setMasque(false);
      else if (y > dernier + 6 && y > 240) setMasque(true);
      else if (y < dernier - 6 || y < 120) setMasque(false);
      dernier = y;
    };
    window.addEventListener("scroll", surDefil, { passive: true });
    return () => window.removeEventListener("scroll", surDefil);
  }, []);

  useEffect(() => {
    if (menu.current) menu.current.open = false;
  }, [pathname]);

  return (
    <header
      className={cn(
        "verre sticky top-0 z-40 border-b border-linen/70 bg-paper/80 backdrop-blur-xl backdrop-saturate-150 transition-transform duration-300 ease-[var(--ease-out)] motion-reduce:transition-none",
        masque && "-translate-y-full motion-reduce:translate-y-0",
      )}
      onFocusCapture={() => setMasque(false)}
    >
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-50 focus:rounded-sm focus:bg-forest focus:px-4 focus:py-2 focus:text-cream"
      >
        {libelleEvitement}
      </a>
      <div className="container-page flex h-16 items-center justify-between gap-6">
        <Link href="/" className="whitespace-nowrap font-display text-xl font-semibold text-forest">
          {logo ?? nom}
        </Link>

        <nav aria-label={libelleNavigation} className="hidden items-center gap-7 xl:flex">
          {liens.map((lien) => {
            const actif = estActif(pathname, lien.href);
            return (
              <Link
                key={lien.href}
                href={lien.href}
                aria-current={actif ? "page" : undefined}
                className="group relative inline-flex min-h-11 items-center text-base font-medium text-ink"
              >
                {lien.libelle}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-0 bottom-2 h-0.5 origin-left bg-leaf transition-transform duration-[180ms] ease-[var(--ease-standard)]",
                    actif ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                  )}
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-4 xl:flex">
          {lienSecondaire ? (
            <Link href={lienSecondaire.href} prefetch={prechargement(lienSecondaire.href)} className="inline-flex min-h-11 items-center font-medium text-meadow underline underline-offset-[3px] hover:decoration-2">
              {lienSecondaire.libelle}
            </Link>
          ) : null}
          <BoutonLien href={cta.href}>{cta.libelle}</BoutonLien>
        </div>

        <details ref={menu} className="group xl:hidden">
          <summary
            aria-label={libelleMenu}
            className="flex size-11 cursor-pointer list-none items-center justify-center rounded-sm border-[1.5px] border-ink text-ink [&::-webkit-details-marker]:hidden"
          >
            <Menu size={22} strokeWidth={1.75} aria-hidden="true" className="group-open:hidden" />
            <X size={22} strokeWidth={1.75} aria-hidden="true" className="hidden group-open:block" />
            <span className="sr-only group-open:hidden">{libelleMenu}</span>
            <span className="sr-only hidden group-open:inline">{libelleFermerMenu}</span>
          </summary>
          <nav
            aria-label={libelleNavigation}
            className="absolute inset-x-0 top-full border-b border-linen bg-paper px-5 pb-6 pt-2 shadow-2"
          >
            <ul className="flex flex-col">
              {liens.map((lien) => (
                <li key={lien.href} className="border-b border-linen">
                  <Link
                    href={lien.href}
                    aria-current={estActif(pathname, lien.href) ? "page" : undefined}
                    onClick={() => {
                      if (menu.current) menu.current.open = false;
                    }}
                    className={cn(
                      "flex min-h-12 items-center text-lg font-medium",
                      estActif(pathname, lien.href) ? "text-meadow" : "text-ink",
                    )}
                  >
                    {lien.libelle}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-col gap-3">
              <BoutonLien href={cta.href} pleineLargeur>
                {cta.libelle}
              </BoutonLien>
              {lienSecondaire ? (
                <Link href={lienSecondaire.href} prefetch={prechargement(lienSecondaire.href)} className="inline-flex min-h-11 items-center justify-center font-medium text-meadow underline underline-offset-[3px]">
                  {lienSecondaire.libelle}
                </Link>
              ) : null}
            </div>
          </nav>
        </details>
      </div>
    </header>
  );
}
