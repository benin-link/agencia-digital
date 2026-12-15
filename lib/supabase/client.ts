"use client";
import { createBrowserClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/types/database";
import { configSupabasePublique } from "./config";

// Client navigateur : clé publique uniquement, soumis à la RLS.
// Sert au téléversement des photos (les politiques Storage vérifient que le
// premier dossier du chemin est une boutique du vendeur connecté).
// Renvoie null si Supabase n'est pas configuré (mode dégradé).
let client: SupabaseClient<Database> | null | undefined;

export function creerClientNavigateur(): SupabaseClient<Database> | null {
  if (client !== undefined) return client;
  const config = configSupabasePublique();
  client = config ? createBrowserClient<Database>(config.url, config.anonKey) : null;
  return client;
}
