import { Suspense } from "react";
import Link from "next/link";
import { contexteUtilisateur } from "@/lib/supabase/server";
import { formaterTelephone } from "@/lib/telephone";
import { lienWhatsApp } from "@/lib/whatsapp";
import { LIBELLES_STATUT_LISTE, STATUTS_LISTE_ATTENTE } from "@/lib/validation/admin";
import { libelleMetier } from "@/lib/validation/boutique";
import { Chargement, Encadre } from "@/components/vendeur/Communs";
import { FormulaireListeAttente } from "@/components/admin/Formulaires";
import { Badge } from "@/components/ui/Badge";

const FORMAT = new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium", timeStyle: "short", timeZone: "Africa/Porto-Novo" });

async function Liste({ searchParams }: { searchParams: PageProps<"/admin/liste-attente">["searchParams"] }) {
  const sp = await searchParams;
  const filtre = typeof sp.statut === "string" && (STATUTS_LISTE_ATTENTE as readonly string[]).includes(sp.statut) ? sp.statut : null;
  const ctx = await contexteUtilisateur();
  if (!ctx) return null;
  let requete = ctx.supabase.from("liste_attente").select("*").order("created_at", { ascending: false }).limit(300);
  if (filtre) requete = requete.eq("statut", filtre as (typeof STATUTS_LISTE_ATTENTE)[number]);
  const { data, error } = await requete;
  if (error) return <Encadre ton="erreur"><p>Lecture impossible.</p></Encadre>;

  return (
    <div className="flex flex-col gap-6">
      <nav aria-label="Filtrer par statut" className="flex flex-wrap gap-3 text-sm">
        <Link href="/admin/liste-attente" className={!filtre ? "font-semibold text-forest" : "text-meadow underline"}>Tous</Link>
        {STATUTS_LISTE_ATTENTE.map((s) => (
          <Link key={s} href={`/admin/liste-attente?statut=${s}`} className={filtre === s ? "font-semibold text-forest" : "text-meadow underline"}>
            {LIBELLES_STATUT_LISTE[s]}
          </Link>
        ))}
      </nav>
      {data.length === 0 ? <p className="text-ink-soft">Aucune inscription.</p> : null}
      <ul className="flex flex-col gap-4">
        {data.map((l) => (
          <li key={l.id} className="flex flex-col gap-3 rounded-md border border-linen bg-cream p-5">
            <div className="flex flex-wrap items-center gap-3">
              <p className="font-semibold">{l.nom}</p>
              <Badge>{LIBELLES_STATUT_LISTE[l.statut]}</Badge>
              <span className="text-sm text-ink-soft">{FORMAT.format(new Date(l.created_at))}</span>
            </div>
            <p className="text-sm">
              <a className="text-meadow underline" href={lienWhatsApp(l.telephone_whatsapp)} target="_blank" rel="noopener noreferrer">
                {formaterTelephone(l.telephone_whatsapp)}
              </a>
              {l.email ? ` · ${l.email}` : ""} · {l.nom_activite} · {libelleMetier(l.metier)} · formule : {l.formule_souhaitee}
            </p>
            {l.canaux_actuels.length ? <p className="text-sm text-ink-soft">Canaux : {l.canaux_actuels.join(", ")}</p> : null}
            {l.message ? <p className="whitespace-pre-line text-sm text-ink-soft">{l.message}</p> : null}
            <FormulaireListeAttente id={l.id} statut={l.statut} date={l.date_demarrage_annoncee} note={l.note_interne} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function PageListeAttente(props: PageProps<"/admin/liste-attente">) {
  return (
    <div className="container-page flex flex-col gap-6 py-10">
      <h1 className="text-h1">Liste d&apos;attente</h1>
      <p className="text-ink-soft">
        Règle de capacité : renseignez la date de démarrage annoncée pour chaque personne contactée. La note interne
        n&apos;est jamais visible du public.
      </p>
      <Suspense fallback={<Chargement />}>
        <Liste searchParams={props.searchParams} />
      </Suspense>
    </div>
  );
}
