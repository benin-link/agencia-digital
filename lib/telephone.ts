// Normalisation et validation des numéros de téléphone (WhatsApp, Mobile Money).
//
// Format de stockage (voir supabase/migrations) : chiffres seuls, format
// international sans "+", directement utilisable dans wa.me.
// Exemple Bénin : 2290197000000 (229 + 01 + 8 chiffres).
//
// RÈGLE BÉNIN, À VÉRIFIER AUPRÈS DE L'ARCEP BÉNIN AVANT LA MISE EN LIGNE :
// le plan de numérotation est passé à 10 chiffres (le préfixe « 01 » est
// ajouté devant les anciens numéros à 8 chiffres). On accepte donc :
//   - 10 chiffres commençant par 01 (ex. 01 97 00 00 00) ;
//   - les mêmes précédés de l'indicatif 229 (+229, 00229 ou 229).
// Les anciens numéros à 8 chiffres ne sont pas acceptés tels quels : on
// propose leur conversion (01 + ancien numéro). Aucun autre contrôle de
// préfixe d'opérateur n'est fait tant que la règle officielle n'est pas
// confirmée (source : ARCEP Bénin, décision sur le passage à 10 chiffres).
//
// Numéros étrangers : acceptés seulement s'ils sont écrits avec + ou 00 et
// un indicatif autre que 229 (8 à 15 chiffres au total, norme E.164).

export const INDICATIF_BENIN = "229";

export type ResultatTelephone =
  | { ok: true; numero: string }
  | { ok: false; raison: "vide" | "invalide" }
  | { ok: false; raison: "ancien_format"; suggestion: string };

export const MESSAGE_NUMERO_INVALIDE =
  "Ce numéro ne semble pas correct. Vérifiez-le, par exemple 01 97 00 00 00.";

export function messageAncienFormat(suggestion: string): string {
  return `Ce numéro semble être à l'ancien format à 8 chiffres. Au Bénin, les numéros ont maintenant 10 chiffres : essayez ${formaterTelephone(suggestion)}.`;
}

/** Retire espaces, points, tirets, parenthèses. Garde un éventuel + initial. */
function nettoyer(entree: string): string {
  const t = entree.trim();
  const plus = t.startsWith("+");
  const chiffres = t.replace(/[\s.\-()/]/g, "").replace(/^\+/, "");
  if (!/^[0-9]*$/.test(chiffres)) return "#";
  return (plus ? "+" : "") + chiffres;
}

/** Convertit un ancien numéro béninois à 8 chiffres vers le format à 10 chiffres. */
export function convertirAncienNumero(huitChiffres: string): string {
  return `${INDICATIF_BENIN}01${huitChiffres}`;
}

export function normaliserTelephone(entree: string | null | undefined): ResultatTelephone {
  if (entree == null || entree.trim() === "") return { ok: false, raison: "vide" };
  const n = nettoyer(entree);
  if (n === "#") return { ok: false, raison: "invalide" };

  let international: string | null = null; // chiffres après + ou 00
  let national: string | null = null;
  if (n.startsWith("+")) international = n.slice(1);
  else if (n.startsWith("00")) international = n.slice(2);
  else if (n.startsWith(INDICATIF_BENIN) && (n.length === 13 || n.length === 11)) {
    international = n;
  } else national = n;

  if (international !== null) {
    if (international.startsWith(INDICATIF_BENIN)) {
      national = international.slice(INDICATIF_BENIN.length);
    } else {
      // Numéro étranger : contrôle de longueur seulement (E.164).
      if (international.length >= 8 && international.length <= 15 && !international.startsWith("0")) {
        return { ok: true, numero: international };
      }
      return { ok: false, raison: "invalide" };
    }
  }

  if (national === null) return { ok: false, raison: "invalide" };
  if (/^01[0-9]{8}$/.test(national)) return { ok: true, numero: INDICATIF_BENIN + national };
  if (/^[0-9]{8}$/.test(national) && !national.startsWith("0")) {
    return { ok: false, raison: "ancien_format", suggestion: convertirAncienNumero(national) };
  }
  return { ok: false, raison: "invalide" };
}

export function estTelephoneValide(entree: string | null | undefined): boolean {
  return normaliserTelephone(entree).ok;
}

export function messageErreurTelephone(r: ResultatTelephone): string | null {
  if (r.ok) return null;
  if (r.raison === "vide") return "Ce champ est nécessaire pour continuer.";
  if (r.raison === "ancien_format") return messageAncienFormat(r.suggestion);
  return MESSAGE_NUMERO_INVALIDE;
}

/** Affichage lisible : +229 01 97 00 00 00. Laisse tel quel ce qu'il ne reconnaît pas. */
export function formaterTelephone(numero: string | null | undefined): string {
  if (!numero) return "";
  const n = numero.replace(/\D/g, "");
  if (n.startsWith(INDICATIF_BENIN) && n.length === 13) {
    const nat = n.slice(3);
    return `+229 ${nat.match(/.{2}/g)!.join(" ")}`;
  }
  return n ? `+${n}` : "";
}
