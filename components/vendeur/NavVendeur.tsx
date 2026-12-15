"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ClipboardList, Home, LayoutGrid, Settings, ChartColumn } from "lucide-react";
import { cn } from "@/lib/utils";

const LIENS = [
  { href: "/vendeur", libelle: "Accueil", Icone: Home },
  { href: "/vendeur/catalogue", libelle: "Catalogue", Icone: LayoutGrid },
  { href: "/vendeur/commandes", libelle: "Commandes", Icone: ClipboardList },
  { href: "/vendeur/apercu-pro", libelle: "Aperçu Pro", Icone: ChartColumn },
  { href: "/vendeur/parametres", libelle: "Paramètres", Icone: Settings },
];

/** Navigation de l'espace vendeur : barre en bas d'écran sur mobile, en haut sur ordinateur. */
export function NavVendeur() {
  return <NavVendeurRendu chemin={usePathname()} />;
}

/** Version sans lien actif, servie comme repli pendant le chargement. */
export function NavVendeurRendu({ chemin }: { chemin: string }) {
  return (
    <nav
      aria-label="Espace vendeur"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-linen bg-cream md:static md:border-b md:border-t-0"
    >
      <ul className="container-page grid grid-cols-5 md:flex md:gap-2">
        {LIENS.map(({ href, libelle, Icone }) => {
          const actif = href === "/vendeur" ? chemin === href : chemin.startsWith(href);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={actif ? "page" : undefined}
                className={cn(
                  "relative flex min-h-14 flex-col items-center justify-center gap-0.5 px-1 text-xs md:min-h-12 md:flex-row md:gap-2 md:px-3 md:text-sm",
                  actif ? "font-semibold text-forest" : "text-ink-soft hover:text-ink",
                )}
              >
                <Icone size={20} strokeWidth={1.75} aria-hidden="true" />
                {libelle}
                {actif ? <span aria-hidden="true" className="entre-barre absolute inset-x-2 top-0 h-[2px] bg-leaf md:inset-x-3 md:bottom-0 md:top-auto" /> : null}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
