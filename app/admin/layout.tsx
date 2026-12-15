import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound, redirect } from "next/navigation";
import { connection } from "next/server";
import { contexteUtilisateur, estAdmin } from "@/lib/supabase/server";
import { supabaseConfigure } from "@/lib/supabase/config";
import { seDeconnecter } from "@/app/(auth)/actions";
import { Chargement, EnTeteEspace, ServiceNonConfigure } from "@/components/vendeur/Communs";

export const metadata: Metadata = { title: "Administration", robots: { index: false } };

// Contrôle du rôle admin côté serveur : le rôle est lu en base (profiles.role),
// jamais dans les métadonnées de l'utilisateur. La RLS le revérifie à chaque requête.
async function GardeAdmin({ children }: { children: React.ReactNode }) {
  await connection(); // toujours rendu à la requête (variables lues à l'exécution)
  if (!supabaseConfigure()) {
    return (
      <div className="container-page py-12">
        <ServiceNonConfigure />
      </div>
    );
  }
  const ctx = await contexteUtilisateur();
  if (!ctx) redirect("/connexion?suivant=/admin");
  if (!(await estAdmin(ctx))) notFound();
  return <>{children}</>;
}

const LIENS = [
  { href: "/admin/liste-attente", libelle: "Liste d'attente" },
  { href: "/admin/boutiques", libelle: "Boutiques" },
  { href: "/admin/etudes-de-cas", libelle: "Études de cas" },
];

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <>
      <EnTeteEspace
        titre="Administration"
        droite={
          <form action={seDeconnecter}>
            <button type="submit" className="min-h-11 text-meadow underline underline-offset-[3px]">
              Se déconnecter
            </button>
          </form>
        }
      />
      <nav aria-label="Administration" className="border-b border-linen bg-cream">
        <ul className="container-page flex flex-wrap gap-4">
          {LIENS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="flex min-h-12 items-center text-ink-soft hover:text-ink">
                {l.libelle}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <main id="contenu" className="flex-1">
        <Suspense fallback={<Chargement />}>
          <GardeAdmin>{children}</GardeAdmin>
        </Suspense>
      </main>
    </>
  );
}
