"use client";

import { useRef, type CSSProperties, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useRevelation } from "./hooks";

export interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Balise rendue. */
  as?: "div" | "section" | "article" | "li" | "ul" | "ol" | "p" | "header" | "figure";
  /** Position dans une séquence : retard de 70 ms par rang (6 rangs maximum). */
  rang?: number;
  /** Translation de départ en px, de bas en haut. 16 maximum, 0 pour un fondu seul. */
  distance?: number;
}

/**
 * Révélation unique à l'entrée dans le viewport : fondu et montée de 16 px au plus, 560 ms.
 * Sans JavaScript, avec prefers-reduced-motion, ou si l'élément est déjà à l'écran au montage :
 * contenu visible, sans mouvement ni scintillement (voir useRevelation et globals.css).
 */
export function Reveal({ children, className, as = "div", rang = 0, distance = 16 }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  useRevelation(ref);
  const Balise = as as ElementType;
  const d = Math.min(Math.max(distance, 0), 16);

  const style = {
    "--rev-distance": `${d}px`,
    "--rev-delai": `${Math.min(rang, 5) * 70}ms`,
  } as CSSProperties;

  return (
    <Balise ref={ref} style={style} className={cn("revelation", className)}>
      {children}
    </Balise>
  );
}
