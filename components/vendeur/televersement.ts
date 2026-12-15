"use client";

import { compresserImage } from "@/lib/images";
import { creerClientNavigateur } from "@/lib/supabase/client";
import { MESSAGE_SERVICE_NON_CONFIGURE } from "@/lib/supabase/config";

/**
 * Compresse puis envoie une photo dans le bucket `boutiques`, sous le dossier
 * de la boutique (seul chemin autorisé par les politiques Storage).
 * Logo : {boutique_id}/logo.webp ; produit : {boutique_id}/produits/{uuid}.webp
 */
export async function televerserImage(
  boutiqueId: string,
  fichier: File,
  type: "logo" | "produit",
): Promise<{ ok: true; chemin: string } | { ok: false; erreur: string }> {
  const supabase = creerClientNavigateur();
  if (!supabase) return { ok: false, erreur: MESSAGE_SERVICE_NON_CONFIGURE };
  const c = await compresserImage(fichier, { cote: type === "logo" ? 512 : 1200 });
  if (!c.ok) return c;
  const ext = c.type === "image/webp" ? "webp" : "jpg";
  const chemin =
    type === "logo" ? `${boutiqueId}/logo.${ext}` : `${boutiqueId}/produits/${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage
    .from("boutiques")
    .upload(chemin, c.fichier, { upsert: true, contentType: c.type, cacheControl: "3600" });
  if (error) {
    return { ok: false, erreur: "L'envoi de la photo a échoué. Vérifiez votre connexion et réessayez." };
  }
  return { ok: true, chemin };
}
