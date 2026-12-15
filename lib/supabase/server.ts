import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
import type { SupabaseClient, User } from "@supabase/supabase-js";
import type { Database, Boutique } from "@/types/database";
import { configSupabasePublique } from "./config";

// Client serveur lié à la session du visiteur (cookies). Clé publique : la RLS
// s'applique avec l'identité de l'utilisateur connecté.
// Renvoie null si Supabase n'est pas configuré (mode dégradé).
export async function creerClientServeur(): Promise<SupabaseClient<Database> | null> {
  // cookies() d'abord : la page reste dynamique même sans configuration, pour
  // qu'un build fait sans variables ne fige pas « service non configuré ».
  const magasin = await cookies();
  const config = configSupabasePublique();
  if (!config) return null;
  return createServerClient<Database>(config.url, config.anonKey, {
    cookies: {
      getAll() {
        return magasin.getAll();
      },
      setAll(aEcrire) {
        try {
          aEcrire.forEach(({ name, value, options }) => magasin.set(name, value, options));
        } catch {
          // Appelé depuis un composant serveur : écriture impossible, le proxy
          // (proxy.ts) se charge de rafraîchir la session.
        }
      },
    },
  });
}

export type ContexteVendeur = {
  supabase: SupabaseClient<Database>;
  utilisateur: User;
};

/** Utilisateur connecté, vérifié auprès de Supabase Auth (getUser, pas getSession). */
export const contexteUtilisateur = cache(async (): Promise<ContexteVendeur | null> => {
  const supabase = await creerClientServeur();
  if (!supabase) return null;
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) return null;
  return { supabase, utilisateur: data.user };
});

/** Boutique du vendeur connecté (une seule par vendeur en V1), ou null. */
export async function boutiqueDuVendeur(ctx: ContexteVendeur): Promise<Boutique | null> {
  const { data } = await ctx.supabase
    .from("boutiques")
    .select("*")
    .eq("proprietaire_id", ctx.utilisateur.id)
    .maybeSingle();
  return data ?? null;
}

/** Vrai si l'utilisateur connecté a le rôle admin (lu en base, jamais dans les métadonnées). */
export async function estAdmin(ctx: ContexteVendeur): Promise<boolean> {
  const { data } = await ctx.supabase
    .from("profiles")
    .select("role")
    .eq("id", ctx.utilisateur.id)
    .maybeSingle();
  return data?.role === "admin";
}
