import { Suspense } from "react";
import Link from "next/link";
import { contexteUtilisateur } from "@/lib/supabase/server";
import { libelleMetier } from "@/lib/validation/boutique";
import { Chargement, Encadre } from "@/components/vendeur/Communs";
import { BoutonSuspension } from "@/components/admin/Formulaires";
import { Badge } from "@/components/ui/Badge";

const STATUTS = { brouillon: "Brouillon", publiee: "En ligne", suspendue: "Suspendue" } as const;

async function Liste() {
  const ctx = await contexteUtilisateur();
  if (!ctx) return null;
  const { data, error } = await ctx.supabase
    .from("boutiques")
    .select("id, nom, slug, metier, statut, est_demo, created_at")
    .order("created_at", { ascending: false })
    .limit(500);
  if (error) return <Encadre ton="erreur"><p>Lecture impossible.</p></Encadre>;
  if (data.length === 0) return <p className="text-ink-soft">Aucune boutique.</p>;
  return (
    <ul className="flex flex-col divide-y divide-linen rounded-md border border-linen bg-cream">
      {data.map((b) => (
        <li key={b.id} className="flex flex-wrap items-center justify-between gap-4 p-4">
          <div className="flex flex-col gap-1">
            <div className="flex flex-wrap items-center gap-2">
              <Link href={`/b/${b.slug}`} className="font-semibold underline-offset-[3px] hover:underline">{b.nom}</Link>
              <Badge variante={b.statut === "suspendue" ? "erreur" : b.statut === "publiee" ? "succes" : "neutre"}>{STATUTS[b.statut]}</Badge>
              {b.est_demo ? <Badge>Démonstration</Badge> : null}
            </div>
            <p className="text-sm text-ink-soft">/b/{b.slug} · {libelleMetier(b.metier)}</p>
          </div>
          {b.est_demo ? null : <BoutonSuspension id={b.id} suspendue={b.statut === "suspendue"} />}
        </li>
      ))}
    </ul>
  );
}

export default function PageBoutiquesAdmin() {
  return (
    <div className="container-page flex flex-col gap-6 py-10">
      <h1 className="text-h1">Boutiques</h1>
      <p className="text-ink-soft">Suspendre une boutique la retire du public. Lever la suspension la remet en brouillon : le vendeur la remet en ligne lui-même.</p>
      <Suspense fallback={<Chargement />}>
        <Liste />
      </Suspense>
    </div>
  );
}
