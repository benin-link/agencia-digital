import { Suspense } from "react";
import { contexteUtilisateur } from "@/lib/supabase/server";
import { Chargement, Encadre } from "@/components/vendeur/Communs";
import { BoutonPublication, FormulaireEtude } from "@/components/admin/Formulaires";
import { Badge } from "@/components/ui/Badge";

async function Liste() {
  const ctx = await contexteUtilisateur();
  if (!ctx) return null;
  const { data, error } = await ctx.supabase
    .from("etudes_de_cas")
    .select("id, slug, nom_client, publie, accord_client_at, created_at")
    .order("created_at", { ascending: false });
  if (error) return <Encadre ton="erreur"><p>Lecture impossible.</p></Encadre>;
  if (data.length === 0) return <p className="text-ink-soft">Aucune étude de cas pour le moment.</p>;
  return (
    <ul className="flex flex-col divide-y divide-linen rounded-md border border-linen bg-cream">
      {data.map((e) => (
        <li key={e.id} className="flex flex-wrap items-center justify-between gap-4 p-4">
          <div>
            <p className="font-semibold">{e.nom_client}</p>
            <p className="text-sm text-ink-soft">
              /etudes-de-cas/{e.slug} · {e.accord_client_at ? `accord du ${e.accord_client_at.slice(0, 10)}` : "sans accord écrit"}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Badge variante={e.publie ? "succes" : "neutre"}>{e.publie ? "Publiée" : "Non publiée"}</Badge>
            <BoutonPublication id={e.id} publie={e.publie} />
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function PageEtudesAdmin() {
  return (
    <div className="container-page flex flex-col gap-10 py-10">
      <div className="flex flex-col gap-4">
        <h1 className="text-h1">Études de cas</h1>
        <Encadre ton="alerte" titre="Règle de publication">
          <p>Uniquement de vrais clients, de vraies mesures et un témoignage mot pour mot, avec l&apos;accord écrit du client. Sans date d&apos;accord, la publication est refusée.</p>
        </Encadre>
        <Suspense fallback={<Chargement />}>
          <Liste />
        </Suspense>
      </div>
      <section className="flex flex-col gap-4">
        <h2 className="text-h2">Nouvelle étude de cas</h2>
        <FormulaireEtude />
      </section>
    </div>
  );
}
