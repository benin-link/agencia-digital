"use client";

import { useCallback, useSyncExternalStore } from "react";

// Panier stocké dans le navigateur (localStorage), un panier par boutique.
// On ne garde que des identifiants de produits et des quantités : les prix
// affichés viennent de la page, et le serveur les relit en base.

export type Panier = Record<string, number>; // produit_id -> quantité

const QUANTITE_MAX = 99;
const ecouteurs = new Set<() => void>();
const caches = new Map<string, { brut: string | null; valeur: Panier }>();
const VIDE: Panier = {};

function cle(boutiqueId: string) {
  return `panier:${boutiqueId}`;
}

function lire(boutiqueId: string): Panier {
  if (typeof window === "undefined") return VIDE;
  let brut: string | null = null;
  try {
    brut = window.localStorage.getItem(cle(boutiqueId));
  } catch {
    brut = null;
  }
  const cache = caches.get(boutiqueId);
  if (cache && cache.brut === brut) return cache.valeur;
  let valeur: Panier = VIDE;
  if (brut) {
    try {
      const objet = JSON.parse(brut) as unknown;
      if (objet && typeof objet === "object") {
        valeur = {};
        for (const [id, q] of Object.entries(objet as Record<string, unknown>)) {
          if (typeof q === "number" && Number.isInteger(q) && q > 0) valeur[id] = Math.min(q, QUANTITE_MAX);
        }
      }
    } catch {
      valeur = VIDE;
    }
  }
  caches.set(boutiqueId, { brut, valeur });
  return valeur;
}

function ecrire(boutiqueId: string, panier: Panier) {
  try {
    if (Object.keys(panier).length === 0) window.localStorage.removeItem(cle(boutiqueId));
    else window.localStorage.setItem(cle(boutiqueId), JSON.stringify(panier));
  } catch {
    // Stockage plein ou désactivé : le panier reste vide, sans planter.
  }
  ecouteurs.forEach((f) => f());
}

function abonner(f: () => void) {
  ecouteurs.add(f);
  const surStockage = (e: StorageEvent) => {
    if (e.key?.startsWith("panier:")) f();
  };
  window.addEventListener("storage", surStockage);
  return () => {
    ecouteurs.delete(f);
    window.removeEventListener("storage", surStockage);
  };
}

export function usePanier(boutiqueId: string) {
  const panier = useSyncExternalStore(
    abonner,
    () => lire(boutiqueId),
    () => VIDE,
  );

  const definir = useCallback(
    (produitId: string, quantite: number) => {
      const suivant = { ...lire(boutiqueId) };
      if (quantite <= 0) delete suivant[produitId];
      else suivant[produitId] = Math.min(Math.trunc(quantite), QUANTITE_MAX);
      ecrire(boutiqueId, suivant);
    },
    [boutiqueId],
  );

  const ajouter = useCallback(
    (produitId: string) => definir(produitId, (lire(boutiqueId)[produitId] ?? 0) + 1),
    [boutiqueId, definir],
  );

  const vider = useCallback(() => ecrire(boutiqueId, {}), [boutiqueId]);

  const nombreArticles = Object.values(panier).reduce((a, b) => a + b, 0);

  return { panier, definir, ajouter, vider, nombreArticles };
}
