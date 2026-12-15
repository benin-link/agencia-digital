import type { MoyenPaiement } from "@/types/database";
import { LIBELLES_PAIEMENT } from "@/lib/whatsapp";
import { formaterTelephone } from "@/lib/telephone";
import { SITE } from "@/lib/config/marque";

/**
 * Moyens de paiement saisis par le vendeur. Affichage seulement : aucun
 * paiement ne passe par la plateforme, le client paie le vendeur directement.
 */
export function BlocPaiement({ moyens, estDemo }: { moyens: MoyenPaiement[]; estDemo: boolean }) {
  if (moyens.length === 0) return null;
  return (
    <section aria-labelledby="titre-paiement" className="rounded-md border border-linen bg-cream p-5">
      <h2 id="titre-paiement" className="text-h3">
        Comment payer
      </h2>
      <p className="mt-2 text-sm text-ink-soft">
        Vous payez le vendeur directement, depuis votre téléphone ou en espèces, après avoir confirmé la commande avec
        lui sur WhatsApp. Aucun paiement ne passe par {SITE.nom}.
        {estDemo ? " Boutique de démonstration : ces moyens de paiement sont des exemples." : ""}
      </p>
      <ul className="mt-4 flex flex-col gap-3">
        {moyens.map((m, i) => (
          <li key={i} className="border-t border-linen pt-3 first:border-t-0 first:pt-0">
            <p className="font-semibold">{LIBELLES_PAIEMENT[m.type] ?? "Autre moyen"}</p>
            {m.numero ? <p className="tabular-nums">{formaterTelephone(m.numero)}</p> : null}
            {m.nom_titulaire ? <p className="text-sm">Au nom de : {m.nom_titulaire}</p> : null}
            {m.instructions ? <p className="text-sm text-ink-soft">{m.instructions}</p> : null}
          </li>
        ))}
      </ul>
    </section>
  );
}
