"use client";

import { Bouton } from "@/components/ui/Bouton";
import { SITE } from "@/lib/config/marque";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main id="contenu" className="container-page flex-1 py-16 md:py-24">
      <p className="font-display text-xl font-semibold text-forest">{SITE.nom}</p>
      <h1 className="mt-8 max-w-[18ch] font-display text-h1 font-semibold">Un instant, quelque chose a coincé</h1>
      <p className="mt-4 text-lead text-ink-soft">
        Un problème de notre côté. Réessayez dans un instant, et si cela continue, écrivez-nous sur WhatsApp.
      </p>
      <div className="mt-8">
        <Bouton taille="lg" onClick={reset}>
          Réessayer
        </Bouton>
      </div>
    </main>
  );
}
