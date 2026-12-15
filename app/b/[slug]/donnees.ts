import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { creerClientAnonyme } from "@/lib/supabase/anonyme";
import { BOUTIQUES_DEMO, PRODUITS_DEMO } from "./demo-fixtures";
import type { Boutique, MoyenPaiement, Produit } from "@/types/database";

export type DonneesBoutique =
  | { etat: "non_configure" }
  | { etat: "introuvable" }
  | { etat: "ok"; boutique: Boutique; produits: Produit[] };

/**
 * Boutique publique et produits visibles. Lecture avec la clé publique, donc
 * soumise à la RLS : seules les boutiques publiées et les produits disponibles
 * sont renvoyés (brouillons et boutiques suspendues : introuvables).
 * Mise en cache, invalidée par les actions du vendeur et de l'admin
 * (updateTag(`boutique:${slug}`)).
 */
export async function chargerBoutique(slug: string): Promise<DonneesBoutique> {
  "use cache";
  cacheLife("hours");
  cacheTag(`boutique:${slug}`);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) || slug.length > 40) return { etat: "introuvable" };
  const supabase = creerClientAnonyme();
  if (!supabase) {
    // Sans base : seules les boutiques de démonstration intégrées sont affichées.
    const demo = BOUTIQUES_DEMO[slug];
    if (demo) return { etat: "ok", boutique: demo, produits: PRODUITS_DEMO[slug] ?? [] };
    return { etat: "non_configure" };
  }
  const { data: boutique } = await supabase
    .from("boutiques")
    .select("*")
    .eq("slug", slug)
    .eq("statut", "publiee")
    .maybeSingle();
  if (!boutique) return { etat: "introuvable" };
  const { data: produits } = await supabase
    .from("produits")
    .select("*")
    .eq("boutique_id", boutique.id)
    .eq("disponible", true)
    .order("ordre")
    .order("created_at")
    .limit(500);
  return { etat: "ok", boutique, produits: produits ?? [] };
}

export function moyensPaiement(b: Boutique): MoyenPaiement[] {
  return Array.isArray(b.moyens_paiement) ? (b.moyens_paiement as MoyenPaiement[]) : [];
}

export function horaires(b: Boutique): Record<string, string> {
  const h = b.horaires;
  if (!h || typeof h !== "object" || Array.isArray(h)) return {};
  return Object.fromEntries(Object.entries(h).filter(([, v]) => typeof v === "string")) as Record<string, string>;
}
