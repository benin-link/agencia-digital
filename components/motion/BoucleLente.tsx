"use client";

import { useState, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";
import "./boucles.css";

/**
 * Enveloppe d'une animation persistante lente : fournit le bouton de pause (WCAG 2.2.2).
 * Le contenu (rendu serveur) reste décoratif. Les animations elles-mêmes sont en CSS.
 */
export function BoucleLente({
  children,
  className,
  surSombre = false,
}: {
  children: ReactNode;
  className?: string;
  surSombre?: boolean;
}) {
  const [pause, setPause] = useState(false);
  return (
    <div className={cn(pause && "boucle-pause", className)}>
      {children}
      <button
        type="button"
        onClick={() => setPause((p) => !p)}
        aria-pressed={pause}
        className={cn(
          "mt-3 inline-flex items-center gap-1.5 rounded-xs px-1 py-1 text-[11px] font-semibold underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf",
          surSombre ? "text-mist hover:text-paper" : "text-ink-soft hover:text-ink",
        )}
      >
        {pause ? <Play className="size-3" aria-hidden="true" /> : <Pause className="size-3" aria-hidden="true" />}
        {pause ? "Reprendre l'animation" : "Mettre en pause l'animation"}
      </button>
    </div>
  );
}
