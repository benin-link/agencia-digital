import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/types/database";
import { configSupabasePublique } from "./config";

// Client serveur avec la clé publique et SANS session (pas de cookies).
// Sert aux lectures publiques (boutique /b/[slug], soumises à la RLS) et à
// l'insertion en liste d'attente. Utilisable dans un composant mis en cache
// puisqu'il ne lit aucune donnée de requête.
export function creerClientAnonyme(): SupabaseClient<Database> | null {
  const config = configSupabasePublique();
  if (!config) return null;
  return createClient<Database>(config.url, config.anonKey, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
}
