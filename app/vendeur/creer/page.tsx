import { Suspense } from "react";
import { redirect } from "next/navigation";
import { contexteUtilisateur, boutiqueDuVendeur } from "@/lib/supabase/server";
import { urlDuSite } from "@/lib/supabase/config";
import { AssistantCreation } from "@/components/vendeur/AssistantCreation";
import { Chargement } from "@/components/vendeur/Communs";

async function Contenu() {
  const ctx = await contexteUtilisateur();
  if (!ctx) redirect("/connexion?suivant=/vendeur/creer");
  if (await boutiqueDuVendeur(ctx)) redirect("/vendeur");
  return <AssistantCreation urlSite={urlDuSite()} />;
}

export default function PageCreer() {
  return (
    <div className="container-page py-10">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-h1">Créer ma boutique</h1>
        <p className="mt-3 mb-8 text-ink-soft">Quatre étapes courtes. Vous pourrez tout modifier ensuite.</p>
        <Suspense fallback={<Chargement />}>
          <Contenu />
        </Suspense>
      </div>
    </div>
  );
}
