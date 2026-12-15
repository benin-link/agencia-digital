"use client";

import { useState } from "react";
import { MessageCircle, Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";
import { MotifProduit, PALETTES, PRODUITS_EXEMPLE, PRIX_EXEMPLE } from "./Telephone";
import "./chantier.css";

const ETAPES = ["Nom", "Couleurs", "Produits", "WhatsApp", "En ligne"] as const;

/**
 * Animation persistante : une boutique d'exemple se construit sous les yeux du visiteur
 * (nom, couleurs, produits, bouton WhatsApp, mise en ligne), puis recommence. Cycle de 28 s, lent, CSS pur.
 * Arrêtable (bouton), figée sur l'image finale sous prefers-reduced-motion. Données d'exemple évidentes.
 */
export function ChantierEnDirect({ description }: { description: string }) {
  const [pause, setPause] = useState(false);
  const palette = { ...PALETTES.mode };
  const produits = PRODUITS_EXEMPLE.mode;

  return (
    <div className={cn("ch w-full max-w-[34rem]", pause && "ch-pause")}>
      <div role="img" aria-label={description} className="ch-anim ch-s overflow-hidden rounded-lg border border-ink/80 bg-cream shadow-3">
        {/* Barre du navigateur + progression */}
        <div aria-hidden="true" className="relative flex items-center gap-1.5 border-b border-linen bg-sand px-3 py-2">
          <span className="size-2 rounded-xs bg-linen" />
          <span className="size-2 rounded-xs bg-linen" />
          <span className="size-2 rounded-xs bg-linen" />
          <span className="ml-2 flex-1 truncate rounded-xs bg-paper px-2 py-0.5 text-[10px] text-ink-soft">votre-boutique</span>
          <span className="ch-anim ch-b absolute inset-x-0 bottom-0 h-[2px] bg-leaf" />
        </div>

        <div aria-hidden="true" className="relative">
          {/* En-tête qui se colore */}
          <div className="relative">
            <div className="absolute inset-0 bg-sand" />
            <div className="ch-anim ch-h relative px-4 pb-3 pt-4 text-cream" style={{ backgroundColor: palette.fond }}>
              <div className="flex items-center justify-between gap-2">
                <span className="ch-anim ch-n block overflow-hidden whitespace-nowrap font-display text-lg font-semibold leading-6">Boutique d&apos;exemple</span>
                <span className="shrink-0 rounded-xs bg-cream px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.08em] text-ink">Exemple</span>
              </div>
              <p className="mt-2 max-w-none text-[11px] leading-snug opacity-95">Commandez en un message, payez par mobile money.</p>
            </div>
          </div>

          {/* Produits */}
          <div className="relative grid grid-cols-2 gap-2.5 p-3.5 sm:grid-cols-4">
            {produits.map((nom, i) => (
              <div key={nom} className="relative">
                {/* Emplacement gris (le chantier) */}
                <div className="ch-anim ch-q rounded-md border border-dashed border-linen bg-paper p-1.5 absolute inset-0" />
                <div className={cn("ch-anim rounded-md border border-linen bg-paper p-1.5", `ch-p${i + 1}`)}>
                  <div className="aspect-square overflow-hidden rounded-xs">
                    <MotifProduit i={i} palette={palette} />
                  </div>
                  <p className="mt-1.5 truncate text-[11px] font-semibold leading-tight text-ink">{nom}</p>
                  <p className="text-[10px] text-ink-soft">{PRIX_EXEMPLE}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Bouton WhatsApp et mise en ligne */}
          <div className="flex items-center justify-between gap-3 border-t border-linen px-3.5 py-3">
            <span className="ch-anim ch-w inline-flex items-center gap-1.5 rounded-md bg-forest px-3 py-2 text-[12px] font-semibold text-cream">
              <MessageCircle className="size-3.5" strokeWidth={2} />
              Commander sur WhatsApp
            </span>
            <span className="ch-anim ch-l inline-flex items-center gap-1.5 text-[11px] font-semibold text-meadow">
              <span className="size-2 rounded-xs bg-leaf" />
              En ligne
            </span>
          </div>
        </div>
      </div>

      {/* Étapes */}
      <ol aria-hidden="true" className="mt-3 flex flex-wrap gap-x-1.5 gap-y-1.5">
        {ETAPES.map((e, i) => (
          <li
            key={e}
            className={cn("ch-anim rounded-xs border px-2 py-1 text-[11px] font-semibold", `ch-e${i + 1}`)}
            style={{ color: "var(--color-ink-soft)", borderColor: "var(--color-linen)" }}
          >
            <span className="mr-1 opacity-70">{String(i + 1).padStart(2, "0")}</span>
            {e}
          </li>
        ))}
        <li className="ml-auto list-none">
          <button
            type="button"
            onClick={() => setPause((p) => !p)}
            aria-pressed={pause}
            className="inline-flex items-center gap-1.5 rounded-xs px-2 py-1 text-[11px] font-semibold text-ink-soft underline-offset-4 hover:text-ink hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf"
          >
            {pause ? <Play className="size-3" aria-hidden="true" /> : <Pause className="size-3" aria-hidden="true" />}
            {pause ? "Reprendre l'animation" : "Mettre en pause l'animation"}
          </button>
        </li>
      </ol>
    </div>
  );
}
