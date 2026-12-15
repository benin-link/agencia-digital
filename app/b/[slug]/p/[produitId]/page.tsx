import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { chargerBoutique, moyensPaiement } from "../../donnees";
import { urlPubliqueStockage } from "@/lib/supabase/config";
import { libellePrix } from "@/lib/prix";
import { BoutiqueIndisponible } from "@/components/boutique/EnTeteBoutique";
import { BlocPaiement } from "@/components/boutique/BlocPaiement";
import { Panier, BoutonAjouter } from "@/components/boutique/Panier";
import { Chargement, EnTeteEspace, PageServiceNonConfigure } from "@/components/vendeur/Communs";
import { Badge } from "@/components/ui/Badge";
import { ImageIcon } from "@/components/icones";

type Props = PageProps<"/b/[slug]/p/[produitId]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, produitId } = await params;
  const d = await chargerBoutique(slug);
  const p = d.etat === "ok" ? d.produits.find((x) => x.id === produitId) : undefined;
  if (d.etat !== "ok" || !p) return { title: "Produit", robots: { index: false } };
  const image = urlPubliqueStockage(p.image_url);
  return {
    title: `${p.nom} | ${d.boutique.nom}`,
    description: p.description?.slice(0, 155) ?? `${p.nom}, ${libellePrix(p.prix, { texteSimple: true })}`,
    robots: d.boutique.est_demo ? { index: false } : undefined,
    openGraph: { title: p.nom, images: image ? [image] : undefined },
  };
}

async function Contenu({ params }: { params: Props["params"] }) {
  const { slug, produitId } = await params;
  const d = await chargerBoutique(slug);
  if (d.etat === "non_configure") {
    return (
      <>
        <EnTeteEspace titre="Boutique" />
        <PageServiceNonConfigure surtitre="Boutique" titre="Ce produit n'est pas disponible pour le moment." />
      </>
    );
  }
  if (d.etat === "introuvable") return <BoutiqueIndisponible />;
  const b = d.boutique;
  const p = d.produits.find((x) => x.id === produitId);
  if (!p) return <BoutiqueIndisponible />;
  const image = urlPubliqueStockage(p.image_url);
  const rdv = b.mode_commande === "rendez_vous";
  const publique = {
    id: b.id, slug: b.slug, nom: b.nom, whatsapp: b.whatsapp, est_demo: b.est_demo,
    mode_commande: b.mode_commande, moyens_paiement: moyensPaiement(b),
  };

  return (
    <>
      {b.est_demo ? (
        <div className="bg-sun text-ink">
          <p className="container-page py-2 text-sm font-semibold">
            Boutique de démonstration : ce produit et son prix sont des exemples.
          </p>
        </div>
      ) : null}
      <div className="container-page flex flex-col gap-8 pb-32 pt-6">
        <Link href={`/b/${b.slug}`} className="min-h-11 self-start text-meadow underline underline-offset-[3px]">
          Retour à {b.nom}
        </Link>
        <div className="grid gap-8 md:grid-cols-2">
          <div className="aspect-square overflow-hidden rounded-lg bg-sand">
            {image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={image} alt={p.nom} className="size-full object-cover" />
            ) : (
              <div className="flex size-full items-center justify-center text-ink-pale">
                <ImageIcon size={36} strokeWidth={1.75} aria-hidden="true" />
              </div>
            )}
          </div>
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-h1">{p.nom}</h1>
              {b.est_demo ? <Badge>Exemple</Badge> : null}
            </div>
            <p className="font-display text-2xl font-semibold tabular-nums">
              {libellePrix(p.prix)}
              {p.duree_minutes ? <span className="text-base font-normal text-ink-soft">{` · ${p.duree_minutes} min`}</span> : null}
            </p>
            {p.description ? <p className="whitespace-pre-line text-ink-soft">{p.description}</p> : null}
            <div className="max-w-xs">
              {rdv ? (
                <Link href={`/b/${b.slug}#rendez-vous`} className="inline-flex min-h-11 items-center font-semibold text-meadow underline underline-offset-[3px]">
                  Demander un rendez-vous
                </Link>
              ) : (
                <BoutonAjouter boutiqueId={b.id} produitId={p.id} nom={p.nom} />
              )}
            </div>
            <BlocPaiement moyens={publique.moyens_paiement} estDemo={b.est_demo} />
          </div>
        </div>
      </div>
      {rdv ? null : (
        <Panier
          boutique={publique}
          produits={d.produits.map((x) => ({ id: x.id, nom: x.nom, prix: x.prix, duree_minutes: x.duree_minutes }))}
        />
      )}
    </>
  );
}

export default function PageProduitPublic(props: Props) {
  return (
    <main id="contenu" className="flex-1">
      <Suspense fallback={<Chargement />}>
        <Contenu params={props.params} />
      </Suspense>
    </main>
  );
}
