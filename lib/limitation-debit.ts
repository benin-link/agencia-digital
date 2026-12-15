// Limitation de débit simple, en mémoire, par clé (souvent l'IP + l'usage).
//
// Fenêtre glissante : au plus `max` appels par `fenetreMs`. Volontairement
// simple et sans dépendance. Limite connue : sur Vercel, chaque instance a sa
// propre mémoire, la limite est donc par instance. Ce n'est qu'une première
// barrière : la base ajoute ses propres garde-fous (3 inscriptions par numéro
// sur 24 h en liste d'attente, 30 commandes par boutique sur 10 minutes).
// Pour une limite globale, brancher plus tard un stockage partagé.

type Entree = { horodatages: number[] };

const seaux = new Map<string, Entree>();
const TAILLE_MAX = 10_000; // borne la mémoire si beaucoup d'IP différentes

export type ResultatLimitation = { autorise: boolean; reessayerDansMs: number };

export function limiter(
  cle: string,
  max: number,
  fenetreMs: number,
  maintenant: number = Date.now(),
): ResultatLimitation {
  const debut = maintenant - fenetreMs;
  let entree = seaux.get(cle);
  if (!entree) {
    if (seaux.size >= TAILLE_MAX) nettoyer(maintenant, fenetreMs);
    entree = { horodatages: [] };
    seaux.set(cle, entree);
  }
  entree.horodatages = entree.horodatages.filter((t) => t > debut);
  if (entree.horodatages.length >= max) {
    const plusAncien = entree.horodatages[0];
    return { autorise: false, reessayerDansMs: Math.max(0, plusAncien + fenetreMs - maintenant) };
  }
  entree.horodatages.push(maintenant);
  return { autorise: true, reessayerDansMs: 0 };
}

function nettoyer(maintenant: number, fenetreMs: number) {
  for (const [cle, entree] of seaux) {
    if (entree.horodatages.every((t) => t <= maintenant - fenetreMs)) seaux.delete(cle);
  }
  // Si tout est encore actif, on vide le plus ancien quart pour rester borné.
  if (seaux.size >= TAILLE_MAX) {
    let n = Math.floor(TAILLE_MAX / 4);
    for (const cle of seaux.keys()) {
      if (n-- <= 0) break;
      seaux.delete(cle);
    }
  }
}

/** Pour les tests uniquement. */
export function reinitialiserLimitation() {
  seaux.clear();
}

/** IP du client à partir des en-têtes (Vercel renseigne x-forwarded-for). */
export function ipDepuisEntetes(entetes: Headers): string {
  const xff = entetes.get("x-forwarded-for");
  if (xff) {
    const premiere = xff.split(",")[0]?.trim();
    if (premiere) return premiere.slice(0, 64);
  }
  const reelle = entetes.get("x-real-ip");
  if (reelle) return reelle.trim().slice(0, 64);
  return "inconnue";
}

export const MESSAGE_TROP_DE_TENTATIVES =
  "Trop d'essais. Patientez quelques minutes avant de réessayer.";
