"use client";

import { useSyncExternalStore } from "react";
import { Bouton } from "@/components/ui/Bouton";

export interface BandeauCookiesProps {
  texte: string;
  libelleAccepter: string;
  libelleRefuser: string;
  libelleRegion: string;
  /** Clé de stockage local du choix. */
  cle?: string;
  /** Rappel optionnel quand l'utilisateur choisit. */
  onChoix?: (choix: "accepte" | "refuse") => void;
}

const EVENEMENT = "cookies-choix-change";

function abonnement(rappel: () => void) {
  window.addEventListener(EVENEMENT, rappel);
  window.addEventListener("storage", rappel);
  return () => {
    window.removeEventListener(EVENEMENT, rappel);
    window.removeEventListener("storage", rappel);
  };
}

/**
 * Bandeau compact en bas à gauche (bas de l'écran en mobile) : deux boutons de même poids visuel.
 * Le choix est gardé en stockage local. Une réserve en fin de page évite de masquer le pied de page.
 */
export function BandeauCookies({
  texte,
  libelleAccepter,
  libelleRefuser,
  libelleRegion,
  cle = "cookies-choix",
  onChoix,
}: BandeauCookiesProps) {
  const visible = useSyncExternalStore(
    abonnement,
    () => {
      try {
        return window.localStorage.getItem(cle) === null;
      } catch {
        return false;
      }
    },
    () => false,
  );

  if (!visible) return null;

  function choisir(choix: "accepte" | "refuse") {
    try {
      window.localStorage.setItem(cle, choix);
    } catch {
      /* stockage indisponible : le bandeau se fermera à la prochaine visite */
    }
    window.dispatchEvent(new Event(EVENEMENT));
    onChoix?.(choix);
  }

  return (
    <>
      <section
        aria-label={libelleRegion}
        className="bandeau-cookies fixed inset-x-2 bottom-2 z-50 rounded-md border border-linen verre bg-cream/85 p-3 shadow-3 backdrop-blur-xl backdrop-saturate-150 sm:inset-x-auto sm:bottom-4 sm:left-4 sm:w-[21rem] sm:p-4"
      >
        <p className="max-w-none text-[0.8125rem] leading-snug text-ink">{texte}</p>
        <div className="mt-2.5 flex gap-2">
          <Bouton variante="secondaire" className="h-11 flex-1 px-3 text-sm" onClick={() => choisir("accepte")}>
            {libelleAccepter}
          </Bouton>
          <Bouton variante="contour" className="h-11 flex-1 px-3 text-sm" onClick={() => choisir("refuse")}>
            {libelleRefuser}
          </Bouton>
        </div>
      </section>
    </>
  );
}
