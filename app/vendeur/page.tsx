import type { CSSProperties } from "react";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { contexteUtilisateur, boutiqueDuVendeur } from "@/lib/supabase/server";
import { urlDuSite } from "@/lib/supabase/config";
import { BoutonLien } from "@/components/ui/Bouton";
import { Badge } from "@/components/ui/Badge";
import { Carte, CarteTitre } from "@/components/ui/Carte";
import { Chargement, Encadre } from "@/components/vendeur/Communs";
import { BoutonStatutBoutique, CopierLien } from "@/components/vendeur/Interactions";
import { lienPartageWhatsApp } from "@/lib/whatsapp";

const STATUTS = {
  brouillon: { libelle: "Brouillon", variante: "neutre" },
  publiee: { libelle: "En ligne", variante: "succes" },
  suspendue: { libelle: "Suspendue", variante: "erreur" },
} as const;

async function Accueil({ searchParams }: { searchParams: PageProps<"/vendeur">["searchParams"] }) {
  const ctx = await contexteUtilisateur();
  if (!ctx) redirect("/connexion");
  const boutique = await boutiqueDuVendeur(ctx);
  if (!boutique) redirect("/vendeur/creer");
  const sp = await searchParams;

  const [{ count: nbProduits }, { count: nbCommandes }] = await Promise.all([
    ctx.supabase.from("produits").select("id", { count: "exact", head: true }).eq("boutique_id", boutique.id),
    ctx.supabase
      .from("commandes")
      .select("id", { count: "exact", head: true })
      .eq("boutique_id", boutique.id)
      .eq("statut", "envoyee"),
  ]);
  const url = `${urlDuSite()}/b/${boutique.slug}`;
  const statut = STATUTS[boutique.statut];

  return (
    <div className="container-page flex flex-col gap-8 py-10">
      {sp.cree ? (
        <Encadre ton="succes" titre="Votre boutique est créée" role="status">
          <p>Ajoutez vos premiers produits, puis mettez-la en ligne quand vous êtes prêt.</p>
        </Encadre>
      ) : null}
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-h1">{boutique.nom}</h1>
          <Badge variante={statut.variante}>{statut.libelle}</Badge>
        </div>
        <p className="break-all text-ink-soft">{url}</p>
      </div>

      {boutique.statut === "suspendue" ? (
        <Encadre ton="erreur" titre="Boutique suspendue" role="alert">
          <p>Votre boutique a été suspendue par l&apos;équipe et n&apos;est plus visible. Écrivez-nous sur WhatsApp pour en parler.</p>
        </Encadre>
      ) : (
        <div className="flex flex-wrap gap-3">
          <BoutonStatutBoutique publiee={boutique.statut === "publiee"} />
          <CopierLien url={url} />
          <BoutonLien href={`/b/${boutique.slug}`} variante="contour">
            Voir ma boutique
          </BoutonLien>
          <BoutonLien
            href={lienPartageWhatsApp(`Découvrez ma boutique : ${url}`)}
            externe
            variante="contour"
          >
            Partager sur WhatsApp
          </BoutonLien>
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        <Carte className="">
          <CarteTitre>Catalogue</CarteTitre>
          <p className="mt-2 text-ink-soft">
            {nbProduits ? `${nbProduits} produit${nbProduits > 1 ? "s" : ""} ou prestation${nbProduits > 1 ? "s" : ""}.` : "Votre boutique est vide pour le moment. Ajoutez votre premier produit."}
          </p>
          <div className="mt-4">
            <BoutonLien href="/vendeur/catalogue/nouveau">Ajouter un produit</BoutonLien>
          </div>
        </Carte>
        <Carte className="" style={{ "--d": "-9s" } as CSSProperties}>
          <CarteTitre>Commandes</CarteTitre>
          <p className="mt-2 text-ink-soft">
            {nbCommandes
              ? `${nbCommandes} demande${nbCommandes > 1 ? "s" : ""} à traiter.`
              : "Aucune commande pour le moment. Partagez votre lien pour en recevoir."}
          </p>
          <div className="mt-4">
            <BoutonLien href="/vendeur/commandes" variante="contour">
              Voir les commandes
            </BoutonLien>
          </div>
        </Carte>
      </div>
    </div>
  );
}

export default function PageVendeur(props: PageProps<"/vendeur">) {
  return (
    <Suspense fallback={<Chargement />}>
      <Accueil searchParams={props.searchParams} />
    </Suspense>
  );
}
