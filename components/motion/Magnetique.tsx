"use client";

import { useRef, type ReactNode } from "react";

/**
 * Bouton magnétique : le contenu se rapproche du pointeur d'au plus 8 px, puis revient (240 ms).
 * Seulement avec un pointeur précis (souris) et sans mouvement réduit : jamais au toucher, jamais au clavier.
 */
export function Magnetique({ children, force = 8 }: { children: ReactNode; force?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const actif = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const bouger = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || !actif()) return;
    const r = el.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
    const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
    el.style.translate = `${Math.max(-1, Math.min(1, dx)) * force}px ${Math.max(-1, Math.min(1, dy)) * force}px`;
  };
  const relacher = () => {
    if (ref.current) ref.current.style.translate = "0 0";
  };

  return (
    <div ref={ref} onPointerMove={bouger} onPointerLeave={relacher} className="inline-block transition-[translate] duration-[240ms] ease-[var(--ease-out)]">
      {children}
    </div>
  );
}
