import { Suspense } from "react";
import { notFound, redirect } from "next/navigation";
import { contexteUtilisateur, boutiqueDuVendeur } from "@/lib/supabase/server";
import { urlPubliqueStockage } from "@/lib/supabase/config";
import { uuid } from "@/lib/validation/communs";
import { FormulaireProduit } from "@/components/vendeur/FormulaireProduit";
import { Chargement } from "@/components/vendeur/Communs";

async function Contenu({ params }: { params: PageProps<"/vendeur/catalogue/[id]">["params"] }) {
  const { id } = await params;
  if (!uuid.safeParse(id).success) notFound();
  const ctx = await contexteUtilisateur();
  if (!ctx) redirect("/connexion?suivant=/vendeur/catalogue");
  const boutique = await boutiqueDuVendeur(ctx);
  if (!boutique) redirect("/vendeur/creer");
  const { data: p } = await ctx.supabase
    .from("produits")
    .select("*")
    .eq("id", id)
    .eq("boutique_id", boutique.id)
    .maybeSingle();
  if (!p) notFound();
  return (
    <FormulaireProduit
      boutiqueId={boutique.id}
      prestation={boutique.mode_commande === "rendez_vous"}
      initial={{
        id: p.id,
        nom: p.nom,
        description: p.description ?? "",
        prix: p.prix == null ? "" : String(p.prix),
        duree_minutes: p.duree_minutes == null ? "" : String(p.duree_minutes),
        categorie: p.categorie ?? "",
        disponible: p.disponible,
        image_url: p.image_url,
        apercu: urlPubliqueStockage(p.image_url),
      }}
    />
  );
}

export default function PageProduit(props: PageProps<"/vendeur/catalogue/[id]">) {
  return (
    <div className="container-page py-10">
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-8 text-h1">Modifier</h1>
        <Suspense fallback={<Chargement />}>
          <Contenu params={props.params} />
        </Suspense>
      </div>
    </div>
  );
}
