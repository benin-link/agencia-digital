import type { Metadata } from "next";
import { Suspense } from "react";
import { chargerBoutique, horaires, moyensPaiement } from "./donnees";
import { urlPubliqueStockage } from "@/lib/supabase/config";
import { SITE } from "@/lib/config/marque";
import { formaterTelephone } from "@/lib/telephone";
import { EnTeteBoutique, BoutiqueIndisponible } from "@/components/boutique/EnTeteBoutique";
import { CarteProduit } from "@/components/boutique/CarteProduit";
import { BlocPaiement } from "@/components/boutique/BlocPaiement";
import { Panier, BlocRendezVous } from "@/components/boutique/Panier";
import { Chargement, EnTeteEspace, PageServiceNonConfigure } from "@/components/vendeur/Communs";
import type { BoutiquePublique } from "@/components/boutique/types";

export async function generateMetadata({ params }: PageProps<"/b/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const d = await chargerBoutique(slug);
  if (d.etat !== "ok") return { title: "Boutique", robots: { index: false } };
  const b = d.boutique;
  const logo = urlPubliqueStockage(b.logo_url);
  return {
    title: b.est_demo ? `${b.nom} (démonstration)` : b.nom,
    description: b.description?.slice(0, 155) ?? `Commandez chez ${b.nom} sur WhatsApp.`,
    robots: b.est_demo ? { index: false } : undefined,
    openGraph: { title: b.nom, siteName: SITE.nom, images: logo ? [logo] : undefined },
  };
}

async function Contenu({ params }: { params: PageProps<"/b/[slug]">["params"] }) {
  const { slug } = await params;
  const d = await chargerBoutique(slug);
  if (d.etat === "non_configure") {
    return (
      <>
        <EnTeteEspace titre="Boutique" />
        <PageServiceNonConfigure surtitre="Boutique" titre="Cette boutique n'est pas disponible pour le moment." />
      </>
    );
  }
  if (d.etat === "introuvable") return <BoutiqueIndisponible />;
  const { boutique: b, produits } = d;
  const rdv = b.mode_commande === "rendez_vous";
  const publique: BoutiquePublique = {
    id: b.id,
    slug: b.slug,
    nom: b.nom,
    whatsapp: b.whatsapp,
    est_demo: b.est_demo,
    mode_commande: b.mode_commande,
    moyens_paiement: moyensPaiement(b),
  };
  const produitsPublics = produits.map((p) => ({ id: p.id, nom: p.nom, prix: p.prix, duree_minutes: p.duree_minutes }));
  const categories = [...new Set(produits.map((p) => p.categorie ?? ""))];

  return (
    <>
      <EnTeteBoutique
        nom={b.nom}
        description={b.description}
        quartier={b.quartier}
        ville={b.ville}
        couleur={b.couleur_principale}
        logo={urlPubliqueStockage(b.logo_url)}
        estDemo={b.est_demo}
        horaires={horaires(b)}
      />
      <div className="container-page flex flex-col gap-10 pb-32 pt-8">
        {produits.length === 0 ? (
          <p className="text-ink-soft">Cette boutique n&apos;a pas encore de produit en ligne.</p>
        ) : (
          categories.map((cat) => (
            <section key={cat || "sans"} aria-label={cat || "Produits"} className={categories.length > 1 ? "flex flex-col gap-4 lg:grid lg:grid-cols-[13rem_1fr] lg:gap-10" : "flex flex-col gap-4"}>
              {categories.length > 1 ? (
                <h2 className="trace-ligne relative flex items-baseline gap-3 border-t border-ink pt-3 text-h3 lg:self-start">{cat || "Autres"}</h2>
              ) : null}
              <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
                {produits
                  .filter((p) => (p.categorie ?? "") === cat)
                  .map((p, i) => (
                    <CarteProduit
                      key={p.id}
                      slug={b.slug}
                      boutiqueId={b.id}
                      produit={p}
                      image={urlPubliqueStockage(p.image_url)}
                      modeRendezVous={rdv}
                      estDemo={b.est_demo}
                      rang={i}
                    />
                  ))}
              </div>
            </section>
          ))
        )}
        {b.est_demo ? null : (
          <p className="text-sm text-ink-soft">
            Si WhatsApp ne s&apos;ouvre pas, écrivez directement au vendeur : {formaterTelephone(b.whatsapp)}
          </p>
        )}
        <div className="grid gap-6 lg:grid-cols-[3fr_2fr]">
          {rdv ? <BlocRendezVous boutique={publique} prestations={produitsPublics} /> : <div />}
          <BlocPaiement moyens={publique.moyens_paiement} estDemo={b.est_demo} />
        </div>
      </div>
      {rdv ? null : <Panier boutique={publique} produits={produitsPublics} />}
    </>
  );
}

export default function PageBoutique(props: PageProps<"/b/[slug]">) {
  return (
    <main id="contenu" className="flex-1">
      <Suspense fallback={<Chargement />}>
        <Contenu params={props.params} />
      </Suspense>
    </main>
  );
}
