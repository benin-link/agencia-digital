import type { ReactNode } from "react";
import { texteRiche } from "@/components/marketing/Section";
import { Reveal } from "@/components/motion/Reveal";
import "@/components/motion/boucles.css";

/**
 * En-tête d'une page interne : bande éditoriale sur grille à filets, surtitre en capitales,
 * très grand titre (un seul h1, mot clé en italique avec `*mot*`), introduction, actions,
 * et un visuel facultatif à droite (maquette dessinée, jamais de photo générée).
 */
export function EnTetePage({
  titre,
  introduction,
  surtitre,
  visuel,
  children,
}: {
  titre: string;
  introduction?: string;
  surtitre?: string;
  visuel?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="grille-filets relative overflow-hidden border-b border-linen bg-paper">
      <div className="container-page relative isolate grid gap-10 pb-10 pt-10 md:pb-14 md:pt-14 lg:grid-cols-12 lg:items-end">
        <Reveal distance={0} className={visuel ? "lg:col-span-7" : "lg:col-span-10"}>
          {surtitre ? (
            <p className="surtitre mb-5 flex items-center gap-3 text-ink-soft">
              <span aria-hidden="true" className="h-px w-8 bg-stem" />
              {surtitre}
            </p>
          ) : null}
          <h1 className="max-w-[18ch] font-display text-[clamp(2.5rem,1.4rem+4.4vw,4.75rem)] font-semibold leading-[1.02]">
            {texteRiche(titre)}
          </h1>
          {introduction ? <p className="mt-6 max-w-[58ch] text-lead text-ink-soft">{introduction}</p> : null}
          {children ? <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">{children}</div> : null}
        </Reveal>
        {visuel ? <div className="lg:col-span-5">{visuel}</div> : null}
      </div>
    </section>
  );
}
