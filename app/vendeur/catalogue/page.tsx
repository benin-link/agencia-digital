import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { contexteUtilisateur, boutiqueDuVendeur } from "@/lib/supabase/server";
import { urlPubliqueStockage } from "@/lib/supabase/config";
import { libellePrix } from "@/lib/prix";
import { BoutonLien } from "@/components/ui/Bouton";
import { Badge } from "@/components/ui/Badge";
import { Chargement, Encadre } from "@/components/vendeur/Communs";
import { ActionsProduit } from "@/components/vendeur/Interactions";
import { ImageIcon } from "@/components/icones";

const CONFIRMATIONS: Record<string, string> = { ajoute: "Produit ajouté.", modifie: "Modification enregistrée." };

async function Liste({ searchParams }: { searchParams: PageProps<"/vendeur/catalogue">["searchParams"] }) {
  const ctx = await contexteUtilisateur();
  if (!ctx) redirect("/connexion?suivant=/vendeur/catalogue");
  const boutique = await boutiqueDuVendeur(ctx);
  if (!boutique) redirect("/vendeur/creer");
  const sp = await searchParams;
  const ok = typeof sp.ok === "string" ? CONFIRMATIONS[sp.ok] : undefined;

  const { data: produits, error } = await ctx.supabase
    .from("produits")
    .select("*")
    .eq("boutique_id", boutique.id)
    .order("ordre")
    .order("created_at");

  return (
    <div className="flex flex-col gap-6">
      {ok ? (
        <Encadre ton="succes" role="status">
          <p>{ok}</p>
        </Encadre>
      ) : null}
      {error ? (
        <Encadre ton="erreur" role="alert">
          <p>Un problème de notre côté. Réessayez dans un instant.</p>
        </Encadre>
      ) : null}
      {produits && produits.length === 0 ? (
        <p className="text-ink-soft">Votre boutique est vide pour le moment. Ajoutez votre premier produit.</p>
      ) : null}
      <ul className="flex flex-col divide-y divide-linen rounded-md border border-linen bg-cream">
        {(produits ?? []).map((p) => {
          const img = urlPubliqueStockage(p.image_url);
          return (
            <li key={p.id} className="flex gap-4 p-4">
              <div className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-sm bg-sand">
                {img ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={img} alt="" className="size-full object-cover" loading="lazy" />
                ) : (
                  <ImageIcon size={22} strokeWidth={1.75} aria-hidden="true" className="text-ink-pale" />
                )}
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Link href={`/vendeur/catalogue/${p.id}`} className="font-semibold text-ink underline-offset-[3px] hover:underline">
                    {p.nom}
                  </Link>
                  {!p.disponible ? <Badge variante="neutre">Masqué</Badge> : null}
                </div>
                <p className="text-sm text-ink-soft">
                  {libellePrix(p.prix)}
                  {p.categorie ? ` · ${p.categorie}` : ""}
                </p>
                <ActionsProduit id={p.id} disponible={p.disponible} nom={p.nom} />
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function PageCatalogue(props: PageProps<"/vendeur/catalogue">) {
  return (
    <div className="container-page flex flex-col gap-6 py-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-h1">Catalogue</h1>
        <BoutonLien href="/vendeur/catalogue/nouveau">Ajouter un produit</BoutonLien>
      </div>
      <Suspense fallback={<Chargement />}>
        <Liste searchParams={props.searchParams} />
      </Suspense>
    </div>
  );
}
