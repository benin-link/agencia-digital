import { NextResponse, type NextRequest } from "next/server";
import type { EmailOtpType } from "@supabase/supabase-js";
import { creerClientServeur } from "@/lib/supabase/server";
import { cheminSuivantSur } from "@/lib/supabase/config";

// Retour du lien magique Supabase Auth.
// Deux formes possibles selon le modèle d'e-mail configuré dans Supabase :
//   ?code=...                      (PKCE, modèle par défaut)
//   ?token_hash=...&type=magiclink (modèle personnalisé)
export async function GET(request: NextRequest) {
  const url = request.nextUrl;
  const suivant = cheminSuivantSur(url.searchParams.get("suivant"));
  const echec = NextResponse.redirect(new URL("/connexion?erreur=lien", url.origin));

  const supabase = await creerClientServeur();
  if (!supabase) return echec;

  const code = url.searchParams.get("code");
  const tokenHash = url.searchParams.get("token_hash");
  const type = url.searchParams.get("type") as EmailOtpType | null;

  let ok = false;
  if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    ok = !error;
  } else if (tokenHash && type) {
    const { error } = await supabase.auth.verifyOtp({ token_hash: tokenHash, type });
    ok = !error;
  }
  if (!ok) return echec;
  return NextResponse.redirect(new URL(suivant, url.origin));
}
