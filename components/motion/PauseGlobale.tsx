"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";

/** Bouton du pied de page : gèle toutes les animations en boucle du site (attribut data-animations sur <html>). */
export function PauseGlobale({
  libellePause = "Mettre en pause toutes les animations",
  libelleReprise = "Reprendre les animations",
  className = "text-mist hover:text-paper",
}: {
  libellePause?: string;
  libelleReprise?: string;
  className?: string;
}) {
  const [pause, setPause] = useState(false);
  return (
    <button
      type="button"
      aria-pressed={pause}
      onClick={() => {
        const suivant = !pause;
        setPause(suivant);
        if (suivant) document.documentElement.dataset.animations = "pause";
        else delete document.documentElement.dataset.animations;
      }}
      className={`inline-flex min-h-11 items-center gap-2 text-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf ${className}`}
    >
      {pause ? <Play className="size-3.5" aria-hidden="true" /> : <Pause className="size-3.5" aria-hidden="true" />}
      {pause ? libelleReprise : libellePause}
    </button>
  );
}
