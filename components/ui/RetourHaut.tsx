"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/** Bouton de retour en haut : apparaît après 900 px de défilement, remonte sans animation brusque (instantané si mouvement réduit). */
export function RetourHaut() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const surDefil = () => setVisible(window.scrollY > 900);
    surDefil();
    window.addEventListener("scroll", surDefil, { passive: true });
    return () => window.removeEventListener("scroll", surDefil);
  }, []);
  return (
    <button
      type="button"
      aria-label="Revenir en haut de la page"
      tabIndex={visible ? 0 : -1}
      onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
      className={cn(
        "fixed bottom-24 right-4 z-40 flex size-11 items-center justify-center rounded-md border border-linen bg-cream/90 text-ink shadow-2 backdrop-blur transition-[opacity,translate,background-color] duration-300 hover:bg-cream sm:right-6",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0",
      )}
    >
      <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4">
        <path d="M8 13V3M3.5 7.5L8 3l4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
