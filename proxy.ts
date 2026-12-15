import { NextResponse, type NextRequest } from "next/server";
import { mettreAJourSession } from "@/lib/supabase/middleware";

// Next 16 : proxy.ts remplace middleware.ts.
// Rafraîchit la session Supabase et redirige vers /connexion pour /vendeur et
// /admin si personne n'est connecté. Ce n'est qu'une première barrière : les
// layouts vérifient la session et le rôle admin côté serveur, chaque Server
// Action revérifie l'utilisateur, et la RLS protège les données.
export async function proxy(request: NextRequest) {
  const { reponse, connecte, configure } = await mettreAJourSession(request);
  const chemin = request.nextUrl.pathname;
  const protege = chemin === "/vendeur" || chemin.startsWith("/vendeur/") || chemin === "/admin" || chemin.startsWith("/admin/");

  // Sans Supabase configuré, on laisse passer : les pages affichent
  // « service non configuré » au lieu de boucler vers /connexion.
  if (protege && configure && !connecte) {
    const url = request.nextUrl.clone();
    url.pathname = "/connexion";
    url.search = "";
    url.searchParams.set("suivant", chemin);
    const redirection = NextResponse.redirect(url);
    reponse.cookies.getAll().forEach((c) => redirection.cookies.set(c));
    return redirection;
  }
  return reponse;
}

export const config = {
  matcher: ["/vendeur/:path*", "/admin/:path*", "/connexion", "/auth/:path*", "/api/export/:path*"],
};
