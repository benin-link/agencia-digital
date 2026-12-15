import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { ImageIcon } from "@/components/icones";

export interface PhotoSlotProps {
  ratio?: "4/5" | "3/2" | "1/1" | "4/3" | "16/9" | "21/9";
  /** Ce qu'il faut photographier, par exemple « une cuisinière devant son étal ». */
  description: string;
  /** Début de la légende, par défaut « Photo à fournir ». */
  prefixe?: string;
  /** Révélation par clip-path au chargement (hero), une fois. */
  revele?: boolean;
  className?: string;
}

/** Emplacement d'une vraie photo prise à Cotonou. Jamais d'image générée (DESIGN.md 3.5). */
export function PhotoSlot({
  ratio = "4/5",
  description,
  prefixe = "Photo à fournir",
  revele,
  className,
}: PhotoSlotProps) {
  const style: CSSProperties = { aspectRatio: ratio.replace("/", " / ") };
  return (
    <div
      role="img"
      aria-label={`${prefixe} : ${description}`}
      style={style}
      className={cn(
        "flex w-full flex-col items-start justify-end gap-2 rounded-lg border border-linen bg-sand p-5 text-ink-soft",
        revele && "photo-revele",
        className,
      )}
    >
      <ImageIcon size={24} strokeWidth={1.75} aria-hidden="true" className="text-forest" />
      <p className="text-sm">{`${prefixe} : ${description}`}</p>
    </div>
  );
}
