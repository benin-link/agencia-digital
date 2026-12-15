// Formatage et calcul des montants en FCFA (entiers, pas de centimes).

const ESPACE_INSECABLE = " ";

/** Groupe les milliers par espaces : 12000 -> "12 000". */
export function grouperMilliers(n: number, separateur = " "): string {
  const signe = n < 0 ? "-" : "";
  const chiffres = Math.abs(Math.trunc(n)).toString();
  return signe + chiffres.replace(/\B(?=(\d{3})+(?!\d))/g, separateur);
}

/**
 * "12 000 FCFA". Par défaut avec des espaces insécables (affichage web, le
 * montant ne se coupe pas). `texteSimple: true` donne des espaces normales,
 * pour les messages WhatsApp et les exports.
 */
export function formaterFCFA(n: number, options: { texteSimple?: boolean } = {}): string {
  const sep = options.texteSimple ? " " : ESPACE_INSECABLE;
  return `${grouperMilliers(n, sep)}${sep}FCFA`;
}

export const LIBELLE_PRIX_SUR_DEMANDE = "Prix sur demande";

/** Prix d'un produit : montant ou « Prix sur demande » si null. */
export function libellePrix(prix: number | null | undefined, options: { texteSimple?: boolean } = {}): string {
  return prix == null ? LIBELLE_PRIX_SUR_DEMANDE : formaterFCFA(prix, options);
}

export type LigneMontant = { prix: number | null; quantite: number };

/**
 * Total estimé. Renvoie `total: null` dès qu'une ligne est « prix sur demande »
 * (même règle que public.creer_commande en base).
 */
export function calculerTotal(lignes: LigneMontant[]): { total: number | null; prixSurDemande: boolean } {
  let total = 0;
  let prixSurDemande = false;
  for (const l of lignes) {
    if (l.prix == null) prixSurDemande = true;
    else total += l.prix * l.quantite;
  }
  return { total: prixSurDemande ? null : total, prixSurDemande };
}

export type ResultatPrix = { ok: true; prix: number | null } | { ok: false; erreur: string };

export const PRIX_MAX = 100_000_000;

/**
 * Lit un prix saisi par le vendeur. Vide = « prix sur demande » (null).
 * Accepte les espaces et points de milliers (« 12 000 », « 12.000 »), refuse
 * les décimales et tout autre caractère.
 */
export function lirePrixSaisi(entree: string | null | undefined): ResultatPrix {
  const brut = (entree ?? "").replace(/[\s  .]/g, "").replace(/fcfa$/i, "");
  if (brut === "") return { ok: true, prix: null };
  if (!/^[0-9]+$/.test(brut)) return { ok: false, erreur: "Écrivez le prix avec des chiffres seulement." };
  const n = Number(brut);
  if (!Number.isSafeInteger(n) || n > PRIX_MAX) {
    return { ok: false, erreur: "Ce prix semble trop élevé. Vérifiez-le." };
  }
  return { ok: true, prix: n };
}
