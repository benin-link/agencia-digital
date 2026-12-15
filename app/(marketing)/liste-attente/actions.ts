"use server";

import { inscrireListeAttente } from "@/lib/supabase/liste-attente";
import { CHAMPS_LISTE_ATTENTE, LISTE_ATTENTE } from "@/content/liste-attente";
import type { ResultatEnvoi, ValeursListeAttente } from "@/components/marketing/ListeAttente";

/*
 * Action serveur du formulaire de liste d'attente (accueil et /liste-attente).
 * Elle revalide tout côté serveur (le client n'est jamais cru), traduit les choix en libellés lisibles
 * pour l'équipe, puis appelle inscrireListeAttente (lib/supabase/liste-attente).
 */

const LIMITE_TEXTE = 300;

function texte(valeur: unknown, max: number): string {
  return typeof valeur === "string" ? valeur.trim().slice(0, max) : "";
}

/** Libellé d'une option, sans la consigne « (précisez) », à partir de sa valeur. Vide si la valeur est inconnue. */
function libelleOption(cle: string, valeur: string): string {
  const champ = CHAMPS_LISTE_ATTENTE.find((c) => c.cle === cle);
  const option = champ?.options?.find((o) => o.valeur === valeur);
  return option ? option.libelle.replace(/\s*\(précisez\)/, "") : "";
}

/** Choix d'une liste, plus la précision libre quand l'option en demande une. */
function choixAvecPrecision(valeurs: ValeursListeAttente, cle: string): string {
  const valeur = texte(valeurs[cle], 60);
  const libelle = libelleOption(cle, valeur);
  if (!libelle) return "";
  const option = CHAMPS_LISTE_ATTENTE.find((c) => c.cle === cle)?.options?.find((o) => o.valeur === valeur);
  if (!option?.precise) return libelle;
  const precision = texte(valeurs[`${cle}_precision`], 120);
  return precision ? `${libelle} : ${precision}` : libelle;
}

export async function envoyerListeAttente(valeurs: ValeursListeAttente): Promise<ResultatEnvoi> {
  const messages = LISTE_ATTENTE.messages;
  const prenom = texte(valeurs.prenom, 120);
  const whatsapp = texte(valeurs.whatsapp, 30);
  const activite = choixAvecPrecision(valeurs, "activite");
  const ville = choixAvecPrecision(valeurs, "ville");
  const voie = libelleOption("voie", texte(valeurs.voie, 30));
  const budget = libelleOption("budget", texte(valeurs.budget, 30));
  const canaux = (Array.isArray(valeurs.canaux) ? valeurs.canaux : [])
    .filter((c): c is string => typeof c === "string")
    .map((c) => libelleOption("canaux", c))
    .filter(Boolean)
    .slice(0, 10);

  if (!prenom || !activite || !ville || !voie) return { ok: false, message: messages.obligatoire };
  if (!/^[\d\s.\-()+]{8,30}$/.test(whatsapp)) return { ok: false, message: messages.telephone };
  if (valeurs.consentement !== true) return { ok: false, message: messages.consentement };

  // Ces deux textes libres n'ont pas de champ propre côté base : ils partent ensemble dans `reseau`.
  const commandes = texte(valeurs.commandes, 150);
  const mot = texte(valeurs.message, 400);
  const reseau =
    [commandes && `Commandes aujourd'hui : ${commandes}`, mot && `Message : ${mot}`]
      .filter(Boolean)
      .join(". ")
      .slice(0, LIMITE_TEXTE) || undefined;

  try {
    const resultat = await inscrireListeAttente({
      prenom,
      whatsapp,
      activite,
      canaux,
      ville,
      voie,
      budget,
      consentement: true,
      reseau,
    });
    return resultat.ok ? { ok: true } : { ok: false, message: resultat.erreur };
  } catch {
    return { ok: false };
  }
}
