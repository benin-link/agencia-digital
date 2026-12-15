import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import type { Database } from "@/types/database";
import { configSupabasePublique } from "./config";

/**
 * Rafraîchit la session Supabase (cookies) et renvoie l'utilisateur.
 * Appelé par proxy.ts. Sans configuration Supabase, ne fait rien.
 */
export async function mettreAJourSession(request: NextRequest): Promise<{
  reponse: NextResponse;
  connecte: boolean;
  configure: boolean;
}> {
  let reponse = NextResponse.next({ request });
  const config = configSupabasePublique();
  if (!config) return { reponse, connecte: false, configure: false };

  const supabase = createServerClient<Database>(config.url, config.anonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(aEcrire, entetes) {
        aEcrire.forEach(({ name, value }) => request.cookies.set(name, value));
        reponse = NextResponse.next({ request });
        aEcrire.forEach(({ name, value, options }) => reponse.cookies.set(name, value, options));
        if (entetes) Object.entries(entetes).forEach(([k, v]) => reponse.headers.set(k, v));
      },
    },
  });

  // Ne rien intercaler entre la création du client et getUser().
  let connecte = false;
  try {
    const { data } = await supabase.auth.getUser();
    connecte = Boolean(data.user);
  } catch {
    connecte = false;
  }
  return { reponse, connecte, configure: true };
}
