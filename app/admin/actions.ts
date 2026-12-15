"use server";

// Server Actions admin (tâche D10). Chaque action revérifie le rôle admin en
// base, valide les entrées, écrit avec la session de l'admin (RLS) puis trace
// l'action dans journal_admin.

import { updateTag } from "next/cache";
import { contexteUtilisateur, estAdmin, type ContexteVendeur } from "@/lib/supabase/server";
import {
  schemaEtudeDeCas,
  schemaMajListeAttente,
  schemaPublicationEtude,
  schemaStatutBoutiqueAdmin,
} from "@/lib/validation/admin";
import type { Json } from "@/types/database";

export type EtatAdmin = { ok?: boolean; message?: string; erreur?: string };

const ERREUR = "L'opération a échoué. Réessayez.";

async function exigerAdmin(): Promise<ContexteVendeur | null> {
  const ctx = await contexteUtilisateur();
  if (!ctx || !(await estAdmin(ctx))) return null;
  return ctx;
}

async function journaliser(ctx: ContexteVendeur, action: string, table: string, id: string, details: Json) {
  const { error } = await ctx.supabase
    .from("journal_admin")
    .insert({ auteur_id: ctx.utilisateur.id, action, cible_table: table, cible_id: id, details });
  if (error) console.error("[admin] journal", error.code, error.message);
}

export async function majListeAttente(_p: EtatAdmin, formData: FormData): Promise<EtatAdmin> {
  const ctx = await exigerAdmin();
  if (!ctx) return { erreur: "Accès réservé à l'équipe." };
  const r = schemaMajListeAttente.safeParse({
    id: formData.get("id"),
    statut: formData.get("statut"),
    date_demarrage_annoncee: String(formData.get("date_demarrage_annoncee") ?? ""),
    note_interne: String(formData.get("note_interne") ?? ""),
  });
  if (!r.success) return { erreur: r.error.issues[0]?.message ?? "Valeurs invalides." };
  const { id, ...maj } = r.data;
  const { error } = await ctx.supabase.from("liste_attente").update(maj).eq("id", id);
  if (error) return { erreur: ERREUR };
  await journaliser(ctx, "liste_attente.maj", "liste_attente", id, { statut: maj.statut, date: maj.date_demarrage_annoncee });
  return { ok: true, message: "Enregistré." };
}

export async function changerStatutBoutiqueAdmin(_p: EtatAdmin, formData: FormData): Promise<EtatAdmin> {
  const ctx = await exigerAdmin();
  if (!ctx) return { erreur: "Accès réservé à l'équipe." };
  const r = schemaStatutBoutiqueAdmin.safeParse({ id: formData.get("id"), statut: formData.get("statut") });
  if (!r.success) return { erreur: "Valeurs invalides." };
  const { data, error } = await ctx.supabase
    .from("boutiques")
    .update({ statut: r.data.statut })
    .eq("id", r.data.id)
    .select("slug")
    .maybeSingle();
  if (error || !data) return { erreur: ERREUR };
  updateTag(`boutique:${data.slug}`);
  await journaliser(ctx, r.data.statut === "suspendue" ? "boutique.suspension" : "boutique.levee_suspension", "boutiques", r.data.id, {
    statut: r.data.statut,
  });
  return { ok: true, message: r.data.statut === "suspendue" ? "Boutique suspendue." : "Suspension levée (boutique en brouillon)." };
}

export async function creerEtudeDeCas(_p: EtatAdmin, formData: FormData): Promise<EtatAdmin> {
  const ctx = await exigerAdmin();
  if (!ctx) return { erreur: "Accès réservé à l'équipe." };
  let mesures: unknown = [];
  try {
    mesures = JSON.parse(String(formData.get("mesures") || "[]"));
  } catch {
    return { erreur: "Mesures illisibles." };
  }
  const r = schemaEtudeDeCas.safeParse({
    slug: String(formData.get("slug") ?? ""),
    nom_client: String(formData.get("nom_client") ?? ""),
    activite: String(formData.get("activite") ?? ""),
    metier: String(formData.get("metier") ?? ""),
    formule: String(formData.get("formule") ?? ""),
    probleme: String(formData.get("probleme") ?? ""),
    solution: String(formData.get("solution") ?? ""),
    temoignage: String(formData.get("temoignage") ?? ""),
    accord_client_le: String(formData.get("accord_client_le") ?? ""),
    publie: formData.get("publie") === "on",
    mesures,
  });
  if (!r.success) return { erreur: r.error.issues[0]?.message ?? "Valeurs invalides." };
  const e = r.data;
  const { data, error } = await ctx.supabase
    .from("etudes_de_cas")
    .insert({
      slug: e.slug,
      nom_client: e.nom_client,
      activite: e.activite || null,
      metier: e.metier || null,
      formule: e.formule || null,
      probleme: e.probleme || null,
      solution: e.solution || null,
      temoignage: e.temoignage || null,
      accord_client_at: e.accord_client_le ? `${e.accord_client_le}T12:00:00+01:00` : null,
      publie: e.publie,
      mesures: e.mesures,
    })
    .select("id")
    .single();
  if (error || !data) {
    if (error?.code === "23505") return { erreur: "Ce slug existe déjà." };
    if (error?.code === "23514") return { erreur: "Publication refusée par la base : accord du client manquant ou mesures incomplètes." };
    return { erreur: ERREUR };
  }
  await journaliser(ctx, "etude.creation", "etudes_de_cas", data.id, { publie: e.publie });
  updateTag("etudes-de-cas");
  return { ok: true, message: "Étude de cas enregistrée." };
}

export async function basculerPublicationEtude(_p: EtatAdmin, formData: FormData): Promise<EtatAdmin> {
  const ctx = await exigerAdmin();
  if (!ctx) return { erreur: "Accès réservé à l'équipe." };
  const r = schemaPublicationEtude.safeParse({ id: formData.get("id"), publie: formData.get("publie") === "true" });
  if (!r.success) return { erreur: "Valeurs invalides." };
  if (r.data.publie) {
    const { data } = await ctx.supabase.from("etudes_de_cas").select("accord_client_at").eq("id", r.data.id).maybeSingle();
    if (!data?.accord_client_at) return { erreur: "Publication impossible sans la date de l'accord écrit du client." };
  }
  const { error } = await ctx.supabase.from("etudes_de_cas").update({ publie: r.data.publie }).eq("id", r.data.id);
  if (error) return { erreur: ERREUR };
  await journaliser(ctx, r.data.publie ? "etude.publication" : "etude.retrait", "etudes_de_cas", r.data.id, {});
  updateTag("etudes-de-cas");
  return { ok: true, message: r.data.publie ? "Étude publiée." : "Étude retirée." };
}
