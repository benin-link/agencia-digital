import { Suspense } from "react";
import { redirect } from "next/navigation";
import { contexteUtilisateur, boutiqueDuVendeur } from "@/lib/supabase/server";
import { FormulaireProduit } from "@/components/vendeur/FormulaireProduit";
import { Chargement } from "@/components/vendeur/Communs";

async function Contenu() {
  const ctx = await contexteUtilisateur();
  if (!ctx) redirect("/connexion?suivant=/vendeur/catalogue/nouveau");
  const boutique = await boutiqueDuVendeur(ctx);
  if (!boutique) redirect("/vendeur/creer");
  return (
    <FormulaireProduit
      boutiqueId={boutique.id}
      prestation={boutique.mode_commande === "rendez_vous"}
      initial={{ nom: "", description: "", prix: "", duree_minutes: "", categorie: "", disponible: true, image_url: null, apercu: null }}
    />
  );
}

export default function PageNouveauProduit() {
  return (
    <div className="container-page py-10">
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-8 text-h1">Ajouter un produit</h1>
        <Suspense fallback={<Chargement />}>
          <Contenu />
        </Suspense>
      </div>
    </div>
  );
}
