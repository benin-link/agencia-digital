import { BoutonLien } from "@/components/ui/Bouton";
import { SITE } from "@/lib/config/marque";

export default function NotFound() {
  return (
    <main id="contenu" className="container-page flex-1 py-16 md:py-24">
      <p className="font-display text-xl font-semibold text-forest">{SITE.nom}</p>
      <h1 className="mt-8 max-w-[18ch] font-display text-h1 font-semibold">Page introuvable</h1>
      <p className="mt-4 text-lead text-ink-soft">Cette page n&apos;existe pas ou a changé d&apos;adresse.</p>
      <div className="mt-8">
        <BoutonLien href="/" taille="lg" fleche>
          Retour à l&apos;accueil
        </BoutonLien>
      </div>
    </main>
  );
}
