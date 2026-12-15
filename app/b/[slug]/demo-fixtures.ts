import type { Boutique, Produit } from "@/types/database";

/**
 * Boutiques de démonstration intégrées au code (miroir de supabase/seed.sql).
 * Utilisées seulement quand aucune base n'est configurée, pour que les modèles restent visibles
 * (aperçu local, démonstration). Données d'exemple évidentes : aucune boutique, aucun prix réel.
 */
const base = {
  proprietaire_id: null,
  whatsapp: "22900000000",
  quartier: "Quartier exemple",
  ville: "Cotonou",
  logo_url: null,
  couverture_url: null,
  devise: "XOF",
  est_demo: true,
  statut: "publiee",
  created_at: "2026-12-11T00:00:00Z",
  updated_at: "2026-12-11T00:00:00Z",
} as const;

const semaine = (h: string, sam: string) => ({ lundi: h, mardi: h, mercredi: h, jeudi: h, vendredi: h, samedi: sam, dimanche: "fermé" });
const momo = { type: "mtn_momo", numero: "", nom_titulaire: "Exemple", instructions: "Exemple : le vendeur indique ici son numéro Mobile Money." };

export const BOUTIQUES_DEMO: Record<string, Boutique> = {
  "demo-mode": {
    ...base, id: "d0000000-0000-4000-8000-000000000002", slug: "demo-mode", nom: "Boutique Mode Exemple (démonstration)", metier: "mode", mode_commande: "panier",
    description: "Boutique de démonstration. Les articles, les prix et les textes sont des exemples pour montrer le modèle « Mode et vêtements ». Cette boutique n'existe pas.",
    horaires: semaine("10h-20h", "10h-20h"), moyens_paiement: [{ ...momo, type: "moov_money" }], couleur_principale: "#0F7A36",
  },
  "demo-beaute": {
    ...base, id: "d0000000-0000-4000-8000-000000000001", slug: "demo-beaute", nom: "Salon Exemple (démonstration)", metier: "beaute", mode_commande: "rendez_vous",
    description: "Boutique de démonstration. Les prestations, les prix et les textes sont des exemples pour montrer le modèle « Beauté et coiffure ». Ce salon n'existe pas.",
    horaires: semaine("9h-19h", "9h-17h"), moyens_paiement: [momo, { type: "especes", numero: "", nom_titulaire: "", instructions: "Exemple : paiement sur place." }], couleur_principale: "#0E4430",
  },
  "demo-restauration": {
    ...base, id: "d0000000-0000-4000-8000-000000000003", slug: "demo-restauration", nom: "Cuisine Exemple (démonstration)", metier: "restauration", mode_commande: "panier",
    description: "Boutique de démonstration. Les plats, les prix et les textes sont des exemples pour montrer le modèle « Restauration et plats ». Ce restaurant n'existe pas.",
    horaires: { ...semaine("11h-15h", "fermé") }, moyens_paiement: [momo, { type: "especes", numero: "", nom_titulaire: "", instructions: "Exemple : paiement à la livraison." }], couleur_principale: "#9A5B00",
  },
  "demo-rendez-vous": {
    ...base, id: "d0000000-0000-4000-8000-000000000004", slug: "demo-rendez-vous", nom: "Cabinet Exemple (démonstration)", metier: "rendez_vous", mode_commande: "rendez_vous",
    description: "Boutique de démonstration. Les prestations, les prix et les textes sont des exemples pour montrer la prise de rendez-vous. Ce cabinet n'existe pas.",
    horaires: semaine("8h-17h", "fermé"), moyens_paiement: [{ ...momo, type: "celtiis_cash" }], couleur_principale: "#0A2F21",
  },
} as unknown as Record<string, Boutique>;

const p = (n: string, boutique: string, nom: string, description: string, prix: number | null, duree: number | null, categorie: string, ordre: number): Produit =>
  ({ id: `d1000000-0000-4000-8000-000000000${n}`, boutique_id: boutique, nom, description, prix, duree_minutes: duree, image_url: null, categorie, disponible: true, ordre, created_at: "2026-12-11T00:00:00Z", updated_at: "2026-12-11T00:00:00Z" }) as Produit;

const B = (n: number) => `d0000000-0000-4000-8000-00000000000${n}`;
export const PRODUITS_DEMO: Record<string, Produit[]> = {
  "demo-beaute": [
    p("101", B(1), "Tresses simples (exemple)", "Prestation d'exemple.", 5000, 120, "Coiffure", 1),
    p("102", B(1), "Pose de vernis (exemple)", "Prestation d'exemple.", 2000, 30, "Ongles", 2),
    p("103", B(1), "Maquillage événement (exemple)", "Prestation d'exemple. Prix sur demande.", null, 60, "Maquillage", 3),
  ],
  "demo-mode": [
    p("201", B(2), "Chemise en pagne (exemple)", "Article d'exemple. Tailles S à XL.", 8000, null, "Hommes", 1),
    p("202", B(2), "Robe en wax (exemple)", "Article d'exemple. Tailles S à XL.", 12000, null, "Femmes", 2),
    p("203", B(2), "Sac en tissu (exemple)", "Article d'exemple.", 4500, null, "Accessoires", 3),
  ],
  "demo-restauration": [
    p("301", B(3), "Plat du jour (exemple)", "Plat d'exemple.", 1500, null, "Plats", 1),
    p("302", B(3), "Riz sauce arachide (exemple)", "Plat d'exemple.", 1500, null, "Plats", 2),
    p("303", B(3), "Jus de bissap (exemple)", "Boisson d'exemple.", 500, null, "Boissons", 3),
  ],
  "demo-rendez-vous": [
    p("401", B(4), "Consultation (exemple)", "Prestation d'exemple.", 10000, 45, "Consultations", 1),
    p("402", B(4), "Séance de suivi (exemple)", "Prestation d'exemple.", 7000, 30, "Consultations", 2),
  ],
};
