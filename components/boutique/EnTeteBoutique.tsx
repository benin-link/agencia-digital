import { CREME, texteSur } from "@/lib/couleur";
import { Badge } from "@/components/ui/Badge";
import { Encadre } from "@/components/vendeur/Communs";

export function EnTeteBoutique({
  nom,
  description,
  quartier,
  ville,
  couleur,
  logo,
  estDemo,
  horaires,
}: {
  nom: string;
  description: string | null;
  quartier: string | null;
  ville: string;
  couleur: string | null;
  logo: string | null;
  estDemo: boolean;
  horaires: Record<string, string>;
}) {
  const jours = Object.entries(horaires).filter(([, v]) => typeof v === "string" && v);
  // Texte encre ou crème selon la couleur choisie par le vendeur (contraste calculé, QA n° 23).
  const fond = couleur ?? "#0E4430";
  const texte = texteSur(fond);
  const motif = texte === CREME ? "/textures/motif.svg" : "/textures/motif-encre.svg";
  return (
    <header>
      {estDemo ? (
        <div className="bg-sun text-ink">
          <p className="container-page py-2 text-sm font-semibold">
            Boutique de démonstration : les produits, les prix et les textes sont des exemples. Aucune commande n&apos;est
            enregistrée.
          </p>
        </div>
      ) : null}
      <div className="relative overflow-hidden" style={{ backgroundColor: fond, color: texte, backgroundImage: `url(${motif})`, backgroundSize: "64px 64px" }}>
        <div className="container-page relative isolate flex items-center gap-4 py-10 md:gap-6 md:py-14">
          {logo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={logo} alt={`Logo de ${nom}`} className="size-16 shrink-0 rounded-md bg-cream object-cover md:size-20" width={80} height={80} />
          ) : null}
          <div className="flex flex-col gap-2">
            <p className="surtitre">{[quartier, ville].filter(Boolean).join(", ")}</p>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-[clamp(2.25rem,1.5rem+3vw,3.75rem)] leading-[1.04]" style={{ color: texte }}>
                {nom}
              </h1>
              {estDemo ? <Badge variante="ocre">Démonstration</Badge> : null}
            </div>
          </div>
        </div>
      </div>
      {description || jours.length ? (
        <div className="container-page grid gap-4 border-b border-linen py-6 md:grid-cols-[2fr_1fr] md:items-start">
          {description ? <p className="text-lead text-ink-soft">{description}</p> : <span />}
          {jours.length ? (
            <details className="rounded-md border border-linen bg-cream p-3 text-sm">
              <summary className="min-h-8 cursor-pointer font-semibold">Horaires</summary>
              <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
                {jours.map(([j, h]) => (
                  <div key={j} className="contents">
                    <dt className="capitalize">{j}</dt>
                    <dd>{h}</dd>
                  </div>
                ))}
              </dl>
            </details>
          ) : null}
        </div>
      ) : null}
    </header>
  );
}

export function BoutiqueIndisponible() {
  return (
    <div className="container-page py-16">
      <h1 className="text-h1">Boutique introuvable</h1>
      <div className="mt-6 max-w-xl">
        <Encadre ton="neutre">
          <p>Cette boutique n&apos;existe pas, n&apos;est pas encore en ligne, ou a été retirée.</p>
        </Encadre>
      </div>
    </div>
  );
}
