import type { ReactNode } from "react";
import { Surtitre, texteRiche } from "@/components/marketing/Section";
import { Reveal } from "@/components/motion/Reveal";

/**
 * Appel à l'action de fin de page : bande vert encre texturée, grand titre éditorial.
 * Les boutons passés en enfants doivent être lisibles sur fond sombre (variante principale,
 * ou contour avec `surSombre`).
 */
export function AppelAction({
  titre,
  texte,
  surtitre,
  children,
}: {
  titre: string;
  texte?: string;
  surtitre?: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby="titre-appel" className="on-dark texture-encre relative overflow-hidden text-paper">
      <div className="container-page relative isolate py-14 md:py-20">
        <Reveal>
          {surtitre ? <Surtitre libelle={surtitre} surSombre className="mb-5" /> : null}
          <h2 id="titre-appel" className="max-w-[20ch] text-[clamp(2.25rem,1.3rem+3.6vw,4rem)] leading-[1.04]">
            {texteRiche(titre)}
          </h2>
          <div className="mt-8 grid gap-6 border-t border-forest pt-6 lg:grid-cols-12 lg:items-center">
            {texte ? <p className="text-lead text-mist lg:col-span-6">{texte}</p> : <span className="hidden lg:col-span-6 lg:block" />}
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4 lg:col-span-6 lg:justify-end">{children}</div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
