"use server";

// Server Actions du vendeur (tâche D5). Chaque action revérifie l'utilisateur
// (le proxy ne suffit pas), valide toutes les entrées avec zod, puis écrit avec
// la session du vendeur : la RLS reste la dernière barrière.

import { redirect } from "next/navigation";
import { updateTag } from "next/cache";
import { z } from "zod";
import { contexteUtilisateur, boutiqueDuVendeur, type ContexteVendeur } from "@/lib/supabase/server";
import { creerClientService } from "@/lib/supabase/admin";
import { MESSAGE_SERVICE_NON_CONFIGURE } from "@/lib/supabase/config";
import {
  METIERS,
  schemaBoutique,
  schemaProduit,
  cheminLogoValide,
  cheminPhotoProduitValide,
  uuid,
} from "@/lib/validation";
import { schemaStatutCommande } from "@/lib/validation/commande";
import type { Boutique } from "@/types/database";

export type ResultatAction<T = undefined> =
  | ({ ok: true; message?: string } & (T extends undefined ? object : { donnees: T }))
  | { ok: false; erreur: string; champs?: Record<string, string> };

const ERREUR_SERVEUR =
  "Un problème de notre côté. Réessayez dans un instant, et si cela continue, écrivez-nous sur WhatsApp.";
const NON_CONNECTE = "Votre session a expiré. Reconnectez-vous.";

function erreursChamps(e: z.ZodError): Record<string, string> {
  const champs: Record<string, string> = {};
  for (const i of e.issues) {
    const cle = i.path.join(".");
    if (!champs[cle]) champs[cle] = i.message;
  }
  return champs;
}

async function exigerSession(): Promise<ContexteVendeur | { erreur: string }> {
  const ctx = await contexteUtilisateur();
  if (!ctx) return { erreur: NON_CONNECTE };
  return ctx;
}

function invaliderBoutique(...slugs: (string | null | undefined)[]) {
  for (const s of slugs) if (s) updateTag(`boutique:${s}`);
}

// ---------------------------------------------------------------------------
// Boutique
// ---------------------------------------------------------------------------

const schemaCreation = z.object({
  boutique: schemaBoutique,
  consentement: z.literal(true, { message: "Acceptez les conditions d'utilisation pour continuer." }),
});

function messageErreurBoutique(
  code: string | undefined,
  message: string,
): { ok: false; erreur: string; champs?: Record<string, string> } {
  if (code === "23505" && message.includes("slug")) {
    return { ok: false, erreur: "Cette adresse est déjà utilisée. Essayez-en une autre.", champs: { slug: "Cette adresse est déjà utilisée. Essayez-en une autre." } };
  }
  if (code === "23505") return { ok: false, erreur: "Vous avez déjà une boutique." };
  if (code === "23514") return { ok: false, erreur: "Une valeur n'est pas acceptée. Vérifiez l'adresse et les numéros." };
  return { ok: false, erreur: ERREUR_SERVEUR };
}

export async function creerBoutique(entree: unknown): Promise<ResultatAction<{ id: string }>> {
  const ctx = await exigerSession();
  if ("erreur" in ctx) return { ok: false, erreur: ctx.erreur };
  const r = schemaCreation.safeParse(entree);
  if (!r.success) return { ok: false, erreur: "Certaines réponses sont à corriger.", champs: erreursChamps(r.error) };
  const b = r.data.boutique;

  if (await boutiqueDuVendeur(ctx)) return { ok: false, erreur: "Vous avez déjà une boutique." };

  const mode = b.mode_commande ?? METIERS.find((m) => m.valeur === b.metier)?.mode ?? "panier";
  const { data, error } = await ctx.supabase
    .from("boutiques")
    .insert({
      proprietaire_id: ctx.utilisateur.id,
      slug: b.slug,
      nom: b.nom,
      metier: b.metier,
      mode_commande: mode,
      description: b.description || null,
      whatsapp: b.whatsapp,
      quartier: b.quartier || null,
      ville: b.ville,
      couleur_principale: b.couleur_principale,
      moyens_paiement: b.moyens_paiement,
      statut: "brouillon",
    })
    .select("id")
    .single();
  if (error || !data) {
    console.error("[vendeur] création boutique", error?.code, error?.message);
    return messageErreurBoutique(error?.code, error?.message ?? "");
  }

  await ctx.supabase
    .from("profiles")
    .update({ consentement_conditions_at: new Date().toISOString() })
    .eq("id", ctx.utilisateur.id);

  return { ok: true, donnees: { id: data.id } };
}

export async function mettreAJourBoutique(entree: unknown): Promise<ResultatAction> {
  const ctx = await exigerSession();
  if ("erreur" in ctx) return { ok: false, erreur: ctx.erreur };
  const boutique = await boutiqueDuVendeur(ctx);
  if (!boutique) return { ok: false, erreur: "Aucune boutique pour ce compte." };
  const r = schemaBoutique.safeParse(entree);
  if (!r.success) return { ok: false, erreur: "Certaines réponses sont à corriger.", champs: erreursChamps(r.error) };
  const b = r.data;
  const { error } = await ctx.supabase
    .from("boutiques")
    .update({
      slug: b.slug,
      nom: b.nom,
      metier: b.metier,
      mode_commande: b.mode_commande ?? boutique.mode_commande,
      description: b.description || null,
      whatsapp: b.whatsapp,
      quartier: b.quartier || null,
      ville: b.ville,
      couleur_principale: b.couleur_principale,
      moyens_paiement: b.moyens_paiement,
    })
    .eq("id", boutique.id);
  if (error) {
    console.error("[vendeur] maj boutique", error.code, error.message);
    return messageErreurBoutique(error.code, error.message);
  }
  invaliderBoutique(boutique.slug, b.slug);
  return { ok: true, message: "Vos modifications sont enregistrées." };
}

export async function enregistrerLogo(chemin: unknown): Promise<ResultatAction> {
  const ctx = await exigerSession();
  if ("erreur" in ctx) return { ok: false, erreur: ctx.erreur };
  const boutique = await boutiqueDuVendeur(ctx);
  if (!boutique) return { ok: false, erreur: "Aucune boutique pour ce compte." };
  const valeur = chemin === null ? null : typeof chemin === "string" && cheminLogoValide(boutique.id, chemin) ? chemin : undefined;
  if (valeur === undefined) return { ok: false, erreur: "Chemin de photo refusé." };
  const { error } = await ctx.supabase.from("boutiques").update({ logo_url: valeur }).eq("id", boutique.id);
  if (error) return { ok: false, erreur: ERREUR_SERVEUR };
  invaliderBoutique(boutique.slug);
  return { ok: true };
}

export async function changerStatutBoutique(statut: unknown): Promise<ResultatAction> {
  const ctx = await exigerSession();
  if ("erreur" in ctx) return { ok: false, erreur: ctx.erreur };
  const s = z.enum(["brouillon", "publiee"]).safeParse(statut);
  if (!s.success) return { ok: false, erreur: "Statut inconnu." };
  const boutique = await boutiqueDuVendeur(ctx);
  if (!boutique) return { ok: false, erreur: "Aucune boutique pour ce compte." };
  if (boutique.statut === "suspendue") {
    return { ok: false, erreur: "Votre boutique est suspendue par l'équipe. Écrivez-nous sur WhatsApp." };
  }
  const { error } = await ctx.supabase.from("boutiques").update({ statut: s.data }).eq("id", boutique.id);
  if (error) return { ok: false, erreur: ERREUR_SERVEUR };
  invaliderBoutique(boutique.slug);
  return {
    ok: true,
    message: s.data === "publiee" ? "Votre boutique est en ligne. Partagez votre lien." : "Votre boutique n'est plus visible.",
  };
}

// ---------------------------------------------------------------------------
// Catalogue
// ---------------------------------------------------------------------------

export type EtatProduit = { ok?: boolean; erreur?: string; champs?: Record<string, string> };

export async function enregistrerProduit(_prec: EtatProduit, formData: FormData): Promise<EtatProduit> {
  const ctx = await exigerSession();
  if ("erreur" in ctx) return { erreur: ctx.erreur };
  const boutique = await boutiqueDuVendeur(ctx);
  if (!boutique) return { erreur: "Créez d'abord votre boutique." };

  const idBrut = String(formData.get("id") ?? "");
  const id = idBrut ? uuid.safeParse(idBrut) : null;
  if (id && !id.success) return { erreur: "Produit introuvable." };

  const r = schemaProduit.safeParse({
    nom: String(formData.get("nom") ?? ""),
    description: String(formData.get("description") ?? ""),
    prix: String(formData.get("prix") ?? ""),
    duree_minutes: String(formData.get("duree_minutes") ?? ""),
    categorie: String(formData.get("categorie") ?? ""),
    disponible: formData.get("disponible") === "on",
    image_url: String(formData.get("image_url") ?? "") || null,
  });
  if (!r.success) return { erreur: "Certaines informations sont à corriger.", champs: erreursChamps(r.error) };
  const p = r.data;
  if (p.image_url && !cheminPhotoProduitValide(boutique.id, p.image_url)) return { erreur: "Photo refusée." };

  const ligne = {
    nom: p.nom,
    description: p.description || null,
    prix: p.prix,
    duree_minutes: p.duree_minutes,
    categorie: p.categorie || null,
    disponible: p.disponible,
    image_url: p.image_url,
  };
  const { error } = id
    ? await ctx.supabase.from("produits").update(ligne).eq("id", id.data).eq("boutique_id", boutique.id)
    : await ctx.supabase.from("produits").insert({ ...ligne, boutique_id: boutique.id });
  if (error) {
    console.error("[vendeur] produit", error.code, error.message);
    return { erreur: ERREUR_SERVEUR };
  }
  invaliderBoutique(boutique.slug);
  redirect(`/vendeur/catalogue?ok=${id ? "modifie" : "ajoute"}`);
}

export async function basculerDisponibilite(id: unknown, disponible: unknown): Promise<ResultatAction> {
  const ctx = await exigerSession();
  if ("erreur" in ctx) return { ok: false, erreur: ctx.erreur };
  const r = z.object({ id: uuid, disponible: z.boolean() }).safeParse({ id, disponible });
  if (!r.success) return { ok: false, erreur: "Requête invalide." };
  const boutique = await boutiqueDuVendeur(ctx);
  if (!boutique) return { ok: false, erreur: "Aucune boutique pour ce compte." };
  const { error } = await ctx.supabase
    .from("produits")
    .update({ disponible: r.data.disponible })
    .eq("id", r.data.id)
    .eq("boutique_id", boutique.id);
  if (error) return { ok: false, erreur: ERREUR_SERVEUR };
  invaliderBoutique(boutique.slug);
  return { ok: true };
}

export async function supprimerProduit(id: unknown): Promise<ResultatAction> {
  const ctx = await exigerSession();
  if ("erreur" in ctx) return { ok: false, erreur: ctx.erreur };
  const r = uuid.safeParse(id);
  if (!r.success) return { ok: false, erreur: "Requête invalide." };
  const boutique = await boutiqueDuVendeur(ctx);
  if (!boutique) return { ok: false, erreur: "Aucune boutique pour ce compte." };
  const { data: produit } = await ctx.supabase
    .from("produits")
    .select("image_url")
    .eq("id", r.data)
    .eq("boutique_id", boutique.id)
    .maybeSingle();
  const { error } = await ctx.supabase.from("produits").delete().eq("id", r.data).eq("boutique_id", boutique.id);
  if (error) return { ok: false, erreur: ERREUR_SERVEUR };
  if (produit?.image_url && cheminPhotoProduitValide(boutique.id, produit.image_url)) {
    await ctx.supabase.storage.from("boutiques").remove([produit.image_url]);
  }
  invaliderBoutique(boutique.slug);
  return { ok: true, message: "Produit supprimé." };
}

// ---------------------------------------------------------------------------
// Commandes
// ---------------------------------------------------------------------------

export async function changerStatutCommande(id: unknown, statut: unknown): Promise<ResultatAction> {
  const ctx = await exigerSession();
  if ("erreur" in ctx) return { ok: false, erreur: ctx.erreur };
  const r = schemaStatutCommande.safeParse({ id, statut });
  if (!r.success) return { ok: false, erreur: "Requête invalide." };
  // La RLS limite la mise à jour aux commandes de la boutique du vendeur,
  // et le GRANT limite la colonne modifiable à `statut`.
  const { data, error } = await ctx.supabase
    .from("commandes")
    .update({ statut: r.data.statut })
    .eq("id", r.data.id)
    .select("id");
  if (error || !data?.length) return { ok: false, erreur: ERREUR_SERVEUR };
  return { ok: true, message: "Statut enregistré." };
}

// ---------------------------------------------------------------------------
// Suppression du compte et des données
// ---------------------------------------------------------------------------

export type EtatSuppression = { erreur?: string };

async function viderDossierBoutique(boutique: Pick<Boutique, "id">): Promise<boolean> {
  const service = creerClientService();
  if (!service) return false;
  const stockage = service.storage.from("boutiques");
  const chemins: string[] = [];
  for (const dossier of [boutique.id, `${boutique.id}/produits`]) {
    let page = 0;
    for (;;) {
      const { data, error } = await stockage.list(dossier, { limit: 1000, offset: page * 1000 });
      if (error) return false;
      const fichiers = (data ?? []).filter((f) => f.id !== null); // les dossiers ont un id null
      chemins.push(...fichiers.map((f) => `${dossier}/${f.name}`));
      if ((data ?? []).length < 1000) break;
      page++;
    }
  }
  for (let i = 0; i < chemins.length; i += 500) {
    const { error } = await stockage.remove(chemins.slice(i, i + 500));
    if (error) return false;
  }
  return true;
}

export async function supprimerCompte(_prec: EtatSuppression, formData: FormData): Promise<EtatSuppression> {
  const ctx = await exigerSession();
  if ("erreur" in ctx) return { erreur: ctx.erreur };
  if (String(formData.get("confirmation") ?? "").trim().toUpperCase() !== "SUPPRIMER") {
    return { erreur: "Écrivez SUPPRIMER pour confirmer." };
  }
  const service = creerClientService();
  if (!service) return { erreur: MESSAGE_SERVICE_NON_CONFIGURE };

  // 1. Les fichiers ne partent pas en cascade : on vide d'abord {boutique_id}/.
  const boutique = await boutiqueDuVendeur(ctx);
  if (boutique) {
    const ok = await viderDossierBoutique(boutique);
    if (!ok) return { erreur: ERREUR_SERVEUR };
  }
  // 2. Supprimer l'utilisateur Auth : profiles, boutiques, produits, commandes suivent en cascade.
  const { error } = await service.auth.admin.deleteUser(ctx.utilisateur.id);
  if (error) {
    console.error("[vendeur] suppression compte", error.message);
    return { erreur: ERREUR_SERVEUR };
  }
  if (boutique) invaliderBoutique(boutique.slug);
  await ctx.supabase.auth.signOut();
  redirect("/?compte=supprime");
}
