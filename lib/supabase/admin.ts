import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/types/database";
import { configSupabasePublique } from "./config";

// Client avec la CLÉ DE SERVICE : contourne la RLS.
// Importable uniquement côté serveur (`server-only` fait échouer la compilation
// si un composant client l'importe). La variable n'est jamais préfixée
// NEXT_PUBLIC_. Usages autorisés : rpc creer_commande (POST /api/commandes) et
// suppression de compte (fichiers Storage puis utilisateur Auth).
export function creerClientService(): SupabaseClient<Database> | null {
  const config = configSupabasePublique();
  const cle = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!config || !cle) return null;
  return createClient<Database>(config.url, cle, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
}
