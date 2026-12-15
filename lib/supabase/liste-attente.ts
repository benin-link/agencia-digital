import "server-only";
import { headers } from "next/headers";
import { creerClientAnonyme } from "./anonyme";
import { MESSAGE_SERVICE_NON_CONFIGURE } from "./config";
import { ipDepuisEntetes, limiter, MESSAGE_TROP_DE_TENTATIVES } from "@/lib/limitation-debit";
import { preparerLigneListeAttente, type DonneesListeAttente } from "@/lib/validation/liste-attente";

export type { DonneesListeAttente } from "@/lib/validation/liste-attente";

const MESSAGE_ERREUR_SERVEUR =
  "Un problème de notre côté. Réessayez dans un instant, et si cela continue, écrivez-nous sur WhatsApp.";
const MESSAGE_DEJA_ENVOYE =
  "Nous avons déjà reçu votre demande avec ce numéro. Nous vous répondons bientôt.";

/**
 * Inscrit une personne en liste d'attente.
 *
 * À appeler depuis une Server Action. Valide toutes les entrées côté serveur,
 * applique une limitation de débit par IP (5 envois par 10 minutes), puis
 * insère avec la clé publique SANS `.select()` (le public n'a aucun droit de
 * lecture sur la table). La base ajoute son propre garde-fou : 3 inscriptions
 * par numéro sur 24 h.
 *
 * Ne lève jamais d'exception : renvoie `{ ok: false, erreur }` avec un message
 * lisible par le visiteur.
 */
export async function inscrireListeAttente(
  donnees: DonneesListeAttente,
): Promise<{ ok: true } | { ok: false; erreur: string }> {
  try {
    const preparation = preparerLigneListeAttente(donnees);
    if (!preparation.ok) return { ok: false, erreur: preparation.erreur };

    let ip = "inconnue";
    try {
      ip = ipDepuisEntetes(await headers());
    } catch {
      // Appel hors requête (tests) : on garde la clé par défaut.
    }
    const limite = limiter(`liste-attente:${ip}`, 5, 10 * 60 * 1000);
    if (!limite.autorise) return { ok: false, erreur: MESSAGE_TROP_DE_TENTATIVES };

    const supabase = creerClientAnonyme();
    if (!supabase) return { ok: false, erreur: MESSAGE_SERVICE_NON_CONFIGURE };

    const { error } = await supabase.from("liste_attente").insert(preparation.ligne);
    if (error) {
      if (error.code === "54000") return { ok: false, erreur: MESSAGE_DEJA_ENVOYE };
      console.error("[liste-attente] insertion refusée", error.code, error.message);
      return { ok: false, erreur: MESSAGE_ERREUR_SERVEUR };
    }
    return { ok: true };
  } catch (e) {
    console.error("[liste-attente] erreur inattendue", e);
    return { ok: false, erreur: MESSAGE_ERREUR_SERVEUR };
  }
}
