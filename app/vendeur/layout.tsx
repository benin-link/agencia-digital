import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { contexteUtilisateur } from "@/lib/supabase/server";
import { supabaseConfigure } from "@/lib/supabase/config";
import { seDeconnecter } from "@/app/(auth)/actions";
import { Chargement, EnTeteEspace, PageServiceNonConfigure } from "@/components/vendeur/Communs";
import { NavVendeur, NavVendeurRendu } from "@/components/vendeur/NavVendeur";

export const metadata: Metadata = {
  title: "Espace vendeur",
  robots: { index: false },
};

// Contrôle de session côté serveur (le proxy ne suffit pas).
async function Garde({ children }: { children: React.ReactNode }) {
  await connection(); // toujours rendu à la requête (variables lues à l'exécution)
  if (!supabaseConfigure()) {
    // Détail technique dans les journaux du serveur seulement : le site public ne nomme
    // jamais les outils ni les variables d'environnement (revue QA).
    console.error("[vendeur] base non configurée : renseigner NEXT_PUBLIC_SUPABASE_URL et NEXT_PUBLIC_SUPABASE_ANON_KEY.");
    return <PageServiceNonConfigure surtitre="Espace vendeur" titre="Espace vendeur indisponible pour le moment." />;
  }
  const ctx = await contexteUtilisateur();
  if (!ctx) redirect("/connexion?suivant=/vendeur");
  return <>{children}</>;
}

export default function VendeurLayout({ children }: LayoutProps<"/vendeur">) {
  // Sans base configurée, pas de session possible : ni « Se déconnecter » ni navigation vers des pages vides.
  const configure = supabaseConfigure();
  return (
    <>
      <EnTeteEspace
        titre="Espace vendeur"
        droite={
          configure ? (
            <form action={seDeconnecter}>
              <button type="submit" className="min-h-11 text-meadow underline underline-offset-[3px]">
                Se déconnecter
              </button>
            </form>
          ) : undefined
        }
      />
      {configure ? (
        <Suspense fallback={<NavVendeurRendu chemin="" />}>
          <NavVendeur />
        </Suspense>
      ) : null}
      <main id="contenu" className="flex-1 pb-24 md:pb-12">
        <Suspense fallback={<Chargement />}>
          <Garde>{children}</Garde>
        </Suspense>
      </main>
    </>
  );
}
