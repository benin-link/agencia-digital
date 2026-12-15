import { z } from "zod";
import type { Metier } from "@/types/database";
import { normaliserTelephone, messageErreurTelephone } from "@/lib/telephone";
import { lirePrixSaisi } from "@/lib/prix";
import { sansAccents, texteCourt, texteFacultatif, uuid } from "./communs";

// ---------------------------------------------------------------------------
// Métiers (les 5 valeurs de l'énumération public.metier)
// ---------------------------------------------------------------------------
export const METIERS: { valeur: Metier; libelle: string; mode: "panier" | "rendez_vous" }[] = [
  { valeur: "beaute", libelle: "Beauté et coiffure", mode: "rendez_vous" },
  { valeur: "mode", libelle: "Mode et vêtements", mode: "panier" },
  { valeur: "restauration", libelle: "Restauration et plats", mode: "panier" },
  { valeur: "rendez_vous", libelle: "Services sur rendez-vous", mode: "rendez_vous" },
  { valeur: "autre", libelle: "Autre commerce", mode: "panier" },
];

export function libelleMetier(m: string): string {
  return METIERS.find((x) => x.valeur === m)?.libelle ?? m;
}

// ---------------------------------------------------------------------------
// Palette fermée (la base ne vérifie qu'un code #RRGGBB). Couleurs tirées de
// docs/DESIGN.md, assez foncées pour porter un texte clair.
// ---------------------------------------------------------------------------
export const PALETTE_COULEURS = [
  { valeur: "#0E4430", libelle: "Vert forêt" },
  { valeur: "#0F7A36", libelle: "Vert pré" },
  { valeur: "#0A2F21", libelle: "Vert encre" },
  { valeur: "#9A5B00", libelle: "Ocre brûlé" },
  { valeur: "#1F5F8B", libelle: "Bleu" },
  { valeur: "#B3261E", libelle: "Rouge brique" },
  { valeur: "#15190F", libelle: "Noir encre" },
] as const;
export const COULEURS_AUTORISEES: string[] = PALETTE_COULEURS.map((c) => c.valeur);

// ---------------------------------------------------------------------------
// Slug (adresse de la boutique) : copie de public.slug_reserve() en base.
// ---------------------------------------------------------------------------
export const SLUGS_RESERVES = new Set([
  "admin", "administrateur", "api", "auth", "b", "p", "vendeur", "vendeurs",
  "connexion", "deconnexion", "inscription", "compte", "parametres",
  "offres", "libre-service", "accompagnement", "modeles", "services",
  "etudes-de-cas", "engagements", "faq", "liste-attente", "contact",
  "mentions-legales", "confidentialite", "conditions", "aide", "support",
  "agence", "equipe", "officiel", "securite", "paiement", "paiements",
  "mobile-money", "mtn", "moov", "celtiis", "whatsapp", "www", "mail",
  "static", "public", "images", "sitemap", "robots", "favicon", "null", "undefined",
]);

/** Propose un slug à partir d'un nom : « Chez Awa & Fils » -> « chez-awa-fils ». */
export function proposerSlug(nom: string): string {
  return sansAccents(nom)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40)
    .replace(/-+$/g, "");
}

export function erreurSlug(slug: string): string | null {
  if (slug.length < 3 || slug.length > 40) return "L'adresse doit faire entre 3 et 40 caractères.";
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
    return "Lettres minuscules, chiffres et tirets seulement, sans espace ni accent.";
  }
  if (SLUGS_RESERVES.has(slug) || /^demo(-|$)/.test(slug)) {
    return "Cette adresse est réservée. Essayez-en une autre.";
  }
  return null;
}

export const schemaSlug = z
  .string()
  .trim()
  .toLowerCase()
  .superRefine((s, ctx) => {
    const e = erreurSlug(s);
    if (e) ctx.addIssue({ code: "custom", message: e });
  });

/** Numéro de téléphone normalisé (format de stockage 229XXXXXXXXXX). */
export const schemaTelephone = z.string({ message: "Ce champ est nécessaire pour continuer." }).transform((v, ctx) => {
  const r = normaliserTelephone(v);
  if (!r.ok) {
    ctx.addIssue({ code: "custom", message: messageErreurTelephone(r) ?? "Numéro invalide." });
    return z.NEVER;
  }
  return r.numero;
});

export const schemaTelephoneFacultatif = z.string().transform((v, ctx) => {
  if (v.trim() === "") return null;
  const r = normaliserTelephone(v);
  if (!r.ok) {
    ctx.addIssue({ code: "custom", message: messageErreurTelephone(r) ?? "Numéro invalide." });
    return z.NEVER;
  }
  return r.numero;
});

// ---------------------------------------------------------------------------
// Moyens de paiement (même contrôle que public.moyens_paiement_valides)
// ---------------------------------------------------------------------------
export const TYPES_PAIEMENT = ["mtn_momo", "moov_money", "celtiis_cash", "especes", "autre"] as const;

export const schemaMoyenPaiement = z
  .object({
    type: z.enum(TYPES_PAIEMENT),
    numero: z.string().default(""),
    nom_titulaire: texteFacultatif(120),
    instructions: texteFacultatif(500),
  })
  .transform((m, ctx) => {
    let numero = "";
    if (m.numero.trim() !== "") {
      const r = normaliserTelephone(m.numero);
      if (!r.ok) {
        ctx.addIssue({ code: "custom", path: ["numero"], message: messageErreurTelephone(r) ?? "Numéro invalide." });
        return z.NEVER;
      }
      numero = r.numero;
    } else if (m.type !== "especes" && m.type !== "autre") {
      ctx.addIssue({ code: "custom", path: ["numero"], message: "Indiquez le numéro qui reçoit les paiements." });
      return z.NEVER;
    }
    return { type: m.type, numero, nom_titulaire: m.nom_titulaire, instructions: m.instructions };
  });

export const schemaMoyensPaiement = z.array(schemaMoyenPaiement).max(10);

// ---------------------------------------------------------------------------
// Boutique
// ---------------------------------------------------------------------------
export const schemaBoutique = z.object({
  nom: texteCourt(2, 80),
  metier: z.enum(["beaute", "mode", "restauration", "rendez_vous", "autre"], { message: "Choisissez votre métier." }),
  mode_commande: z.enum(["panier", "rendez_vous"]).optional(),
  description: texteFacultatif(1000),
  whatsapp: schemaTelephone,
  quartier: texteFacultatif(80),
  ville: texteFacultatif(80).transform((v) => v || "Cotonou"),
  couleur_principale: z.string().refine((c) => COULEURS_AUTORISEES.includes(c), "Choisissez une couleur de la liste."),
  slug: schemaSlug,
  moyens_paiement: schemaMoyensPaiement,
});
export type DonneesBoutique = z.input<typeof schemaBoutique>;

/** Chemin Storage autorisé pour un logo : {boutique_id}/logo.webp|jpg */
export function cheminLogoValide(boutiqueId: string, chemin: string): boolean {
  return chemin === `${boutiqueId}/logo.webp` || chemin === `${boutiqueId}/logo.jpg`;
}

/** Chemin Storage autorisé pour une photo produit : {boutique_id}/produits/{uuid}.webp|jpg */
export function cheminPhotoProduitValide(boutiqueId: string, chemin: string): boolean {
  const prefixe = `${boutiqueId}/produits/`;
  if (!chemin.startsWith(prefixe)) return false;
  return /^[0-9a-f-]{36}\.(webp|jpg)$/.test(chemin.slice(prefixe.length));
}

// ---------------------------------------------------------------------------
// Produit ou prestation
// ---------------------------------------------------------------------------
export const schemaProduit = z.object({
  nom: texteCourt(1, 120),
  description: texteFacultatif(2000),
  prix: z.string().transform((v, ctx) => {
    const r = lirePrixSaisi(v);
    if (!r.ok) {
      ctx.addIssue({ code: "custom", message: r.erreur });
      return z.NEVER;
    }
    return r.prix;
  }),
  duree_minutes: z.string().transform((v, ctx) => {
    const t = v.trim();
    if (t === "") return null;
    if (!/^[0-9]{1,4}$/.test(t) || Number(t) < 1 || Number(t) > 1440) {
      ctx.addIssue({ code: "custom", message: "Durée en minutes, entre 1 et 1440." });
      return z.NEVER;
    }
    return Number(t);
  }),
  categorie: texteFacultatif(60),
  disponible: z.boolean(),
  image_url: z.string().max(300).nullable(),
});

export const schemaIdentifiant = uuid;
