import { Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Bande de mots clés qui défile lentement (60 s par tour). Arrêtable par une case à cocher
 * stylée en bouton (fonctionne sans JavaScript, via :has). Arrêtée sous prefers-reduced-motion.
 * Le texte est lu une seule fois par les lecteurs d'écran (la copie de bouclage est masquée).
 */
export function BandeMotsCles({
  mots,
  libellePause,
  className,
}: {
  mots: string[];
  libellePause: string;
  className?: string;
}) {
  const liste = (cache: boolean) => (
    <ul
      aria-hidden={cache || undefined}
      className={cn(
        "flex shrink-0 items-center motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:gap-y-1",
        cache && "motion-reduce:hidden",
      )}
    >
      {mots.map((m) => (
        <li key={m} className="flex items-center gap-6 pr-6 font-display text-2xl font-medium text-ink motion-reduce:gap-3 motion-reduce:pr-3 motion-reduce:text-lg md:text-[1.75rem] md:motion-reduce:text-2xl">
          {m}
          <svg viewBox="0 0 12 12" aria-hidden="true" className="size-3 text-meadow">
            <path d="M6 0 12 6 6 12 0 6Z" fill="currentColor" />
          </svg>
        </li>
      ))}
    </ul>
  );
  return (
    <div
      className={cn(
        "bande relative flex items-center overflow-hidden border-b border-linen bg-sand py-4",
        className,
      )}
    >
      <div className="bande-piste flex w-max motion-reduce:w-full motion-reduce:px-4 md:motion-reduce:px-6">
        {liste(false)}
        {liste(true)}
      </div>
      <label className="absolute right-3 top-1/2 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-sm border border-linen bg-paper text-ink has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-forest motion-reduce:hidden">
        <input type="checkbox" className="peer sr-only" />
        <Pause size={18} strokeWidth={1.75} aria-hidden="true" className="peer-checked:hidden" />
        <Play size={18} strokeWidth={1.75} aria-hidden="true" className="hidden peer-checked:block" />
        <span className="sr-only">{libellePause}</span>
      </label>
    </div>
  );
}
