import type { MoyenPaiement } from "@/types/database";

/** Données minimales d'une boutique transmises aux composants clients (aucune donnée privée). */
export type BoutiquePublique = {
  id: string;
  slug: string;
  nom: string;
  whatsapp: string;
  est_demo: boolean;
  mode_commande: "panier" | "rendez_vous";
  moyens_paiement: MoyenPaiement[];
};

export type ProduitPublic = {
  id: string;
  nom: string;
  prix: number | null;
  duree_minutes: number | null;
};
