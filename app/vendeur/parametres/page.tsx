import { Suspense } from "react";
import { redirect } from "next/navigation";
import { contexteUtilisateur, boutiqueDuVendeur } from "@/lib/supabase/server";
import { urlDuSite, urlPubliqueStockage } from "@/lib/supabase/config";
import { formaterTelephone } from "@/lib/telephone";
import { lienWhatsApp } from "@/lib/whatsapp";
import { Chargement } from "@/components/vendeur/Communs";
import { FormulaireParametres } from "@/components/vendeur/FormulaireParametres";
import { SuppressionCompte } from "@/components/vendeur/Interactions";
import type { MoyenSaisi } from "@/components/vendeur/ChampsBoutique";
import { BoutonLien } from "@/components/ui/Bouton";

function versSaisie(numero: string) {
  // Affiche le numéro national (01 97 00 00 00) dans un champ préfixé +229.
  return numero.startsWith("229") && numero.length === 13 ? numero.slice(3) : numero ? `+${numero}` : "";
}

async function Contenu() {
  const ctx = await contexteUtilisateur();
  if (!ctx) redirect("/connexion?suivant=/vendeur/parametres");
  const b = await boutiqueDuVendeur(ctx);
  if (!b) redirect("/vendeur/creer");
  const moyens = (Array.isArray(b.moyens_paiement) ? b.moyens_paiement : []) as MoyenSaisi[];

  return (
    <div className="flex flex-col gap-12">
      <section className="flex flex-col gap-6">
        <h2 className="text-h2">Ma boutique</h2>
        <FormulaireParametres
          boutiqueId={b.id}
          logoUrl={urlPubliqueStockage(b.logo_url)}
          urlSite={urlDuSite()}
          initial={{
            nom: b.nom,
            metier: b.metier,
            mode_commande: b.mode_commande,
            description: b.description ?? "",
            whatsapp: versSaisie(b.whatsapp),
            quartier: b.quartier ?? "",
            ville: b.ville,
            couleur_principale: b.couleur_principale ?? "#0E4430",
            slug: b.slug,
            moyens_paiement: moyens.map((m) => ({
              type: m.type,
              numero: versSaisie(m.numero ?? ""),
              nom_titulaire: m.nom_titulaire ?? "",
              instructions: m.instructions ?? "",
            })),
          }}
        />
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-h2">Tester mon lien WhatsApp</h2>
        <p className="text-ink-soft">
          Les commandes arrivent sur le {formaterTelephone(b.whatsapp)}. Ouvrez ce lien pour vérifier que WhatsApp
          s&apos;ouvre bien sur ce numéro.
        </p>
        <div>
          <BoutonLien href={lienWhatsApp(b.whatsapp, "Test de ma boutique : ce message arrive bien sur mon numéro.")} externe variante="contour">
            Tester mon lien WhatsApp
          </BoutonLien>
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-h2">Exporter mes données</h2>
        <p className="text-ink-soft">Fichiers CSV, lisibles dans un tableur. Vos données vous appartiennent.</p>
        <div className="flex flex-wrap gap-3">
          <a href="/api/export/produits" download className="inline-flex h-11 items-center rounded-sm border-[1.5px] border-ink px-5 font-semibold hover:bg-sand">
            Mes produits
          </a>
          <a href="/api/export/commandes" download className="inline-flex h-11 items-center rounded-sm border-[1.5px] border-ink px-5 font-semibold hover:bg-sand">
            Mes commandes
          </a>
          <a href="/api/export/clients" download className="inline-flex h-11 items-center rounded-sm border-[1.5px] border-ink px-5 font-semibold hover:bg-sand">
            Mes clients
          </a>
        </div>
      </section>

      <section className="flex flex-col gap-4 rounded-md border border-danger/40 bg-danger-bg p-5">
        <h2 className="text-h3">Supprimer mon compte</h2>
        <SuppressionCompte />
      </section>
    </div>
  );
}

export default function PageParametres() {
  return (
    <div className="container-page py-10">
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-8 text-h1">Paramètres</h1>
        <Suspense fallback={<Chargement />}>
          <Contenu />
        </Suspense>
      </div>
    </div>
  );
}
