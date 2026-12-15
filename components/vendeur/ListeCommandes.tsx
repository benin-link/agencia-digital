import type { Commande, CommandeLigne } from "@/types/database";
import { formaterFCFA, libellePrix } from "@/lib/prix";
import { formaterTelephone } from "@/lib/telephone";
import { lienWhatsApp } from "@/lib/whatsapp";
import { Badge } from "@/components/ui/Badge";
import { Encadre } from "./Communs";
import { SelecteurStatutCommande } from "./Interactions";

const FORMAT_DATE = new Intl.DateTimeFormat("fr-FR", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Africa/Porto-Novo",
});

export function ListeCommandes({
  commandes,
  erreur,
}: {
  commandes: (Commande & { commande_lignes: CommandeLigne[] })[];
  erreur?: boolean;
}) {
  if (erreur) {
    return (
      <Encadre ton="erreur" role="alert">
        <p>Un problème de notre côté. Réessayez dans un instant.</p>
      </Encadre>
    );
  }
  if (commandes.length === 0) {
    return <p className="text-ink-soft">Aucune commande pour le moment. Partagez votre lien pour en recevoir.</p>;
  }
  return (
    <ul className="flex flex-col gap-4">
      {commandes.map((c) => (
        <li key={c.id} className="rounded-md border border-linen bg-cream p-5">
          <div className="flex flex-wrap items-center gap-3">
            <p className="font-display text-xl font-semibold">Réf. {c.reference}</p>
            <Badge variante={c.type === "rendez_vous" ? "information" : "neutre"}>
              {c.type === "rendez_vous" ? "Rendez-vous" : "Commande"}
            </Badge>
            <span className="text-sm text-ink-soft">{FORMAT_DATE.format(new Date(c.created_at))}</span>
          </div>
          <div className="mt-3 grid gap-4 md:grid-cols-[1fr_auto]">
            <div className="flex flex-col gap-1">
              <p>
                <span className="font-semibold">{c.client_nom}</span>
                {c.client_quartier ? `, ${c.client_quartier}` : ""}
              </p>
              {c.client_telephone ? (
                <a href={lienWhatsApp(c.client_telephone)} className="text-meadow underline underline-offset-[3px]" target="_blank" rel="noopener noreferrer">
                  {formaterTelephone(c.client_telephone)}
                </a>
              ) : null}
              {c.rdv_souhaite_at ? (
                <p>Rendez-vous souhaité : {FORMAT_DATE.format(new Date(c.rdv_souhaite_at))}</p>
              ) : null}
              <ul className="mt-2 text-sm">
                {c.commande_lignes.map((l) => (
                  <li key={l.id}>
                    {l.quantite} x {l.nom_produit}, {libellePrix(l.prix_unitaire)}
                  </li>
                ))}
              </ul>
              <p className="mt-1 font-semibold">
                Total estimé : {c.total_estime == null ? "à confirmer (prix sur demande)" : formaterFCFA(c.total_estime)}
              </p>
              {c.note ? <p className="text-sm text-ink-soft">Note : {c.note}</p> : null}
            </div>
            <SelecteurStatutCommande id={c.id} statut={c.statut} />
          </div>
        </li>
      ))}
    </ul>
  );
}
