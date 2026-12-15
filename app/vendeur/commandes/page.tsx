import { Suspense } from "react";
import { redirect } from "next/navigation";
import { contexteUtilisateur, boutiqueDuVendeur } from "@/lib/supabase/server";
import { Chargement } from "@/components/vendeur/Communs";
import { ListeCommandes } from "@/components/vendeur/ListeCommandes";
import type { Commande, CommandeLigne } from "@/types/database";

async function Contenu() {
  const ctx = await contexteUtilisateur();
  if (!ctx) redirect("/connexion?suivant=/vendeur/commandes");
  const boutique = await boutiqueDuVendeur(ctx);
  if (!boutique) redirect("/vendeur/creer");
  const { data, error } = await ctx.supabase
    .from("commandes")
    .select("*, commande_lignes(*)")
    .eq("boutique_id", boutique.id)
    .order("created_at", { ascending: false })
    .limit(200);
  return (
    <ListeCommandes
      commandes={(data ?? []) as (Commande & { commande_lignes: CommandeLigne[] })[]}
      erreur={Boolean(error)}
    />
  );
}

export default function PageCommandes() {
  return (
    <div className="container-page flex flex-col gap-6 py-10">
      <h1 className="text-h1">Commandes et rendez-vous</h1>
      <p className="text-ink-soft">
        Une demande apparaît ici quand un client ouvre WhatsApp depuis votre boutique. « WhatsApp ouvert » ne garantit
        pas que le message est parti : vérifiez dans vos conversations, puis changez le statut.
      </p>
      <Suspense fallback={<Chargement />}>
        <Contenu />
      </Suspense>
    </div>
  );
}
