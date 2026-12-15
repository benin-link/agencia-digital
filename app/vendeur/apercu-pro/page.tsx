import type { CSSProperties } from "react";
import { BadgeExemple } from "@/components/ui/Badge";
import { BoutonLien } from "@/components/ui/Bouton";
import { Encadre } from "@/components/vendeur/Communs";

// MAQUETTE (docs/ARCHITECTURE.md 1.2) : aucune donnée réelle n'est lue ici.
// Toutes les valeurs ci-dessous sont des exemples inventés pour montrer ce que
// contiendrait un tableau de bord Pro ou Premium. Elles sont signalées comme
// telles à l'écran et ne décrivent ni la boutique du vendeur ni un client réel.
const INDICATEURS_EXEMPLE = [
  { libelle: "Demandes reçues ce mois", valeur: "Exemple : 24" },
  { libelle: "Commandes confirmées", valeur: "Exemple : 17" },
  { libelle: "Produit le plus demandé", valeur: "Exemple : Robe en wax" },
];

const SEMAINES_EXEMPLE = [
  { semaine: "Semaine 1", demandes: 4 },
  { semaine: "Semaine 2", demandes: 7 },
  { semaine: "Semaine 3", demandes: 5 },
  { semaine: "Semaine 4", demandes: 8 },
];

export default function PageApercuPro() {
  const max = Math.max(...SEMAINES_EXEMPLE.map((s) => s.demandes));
  return (
    <div className="container-page flex flex-col gap-8 py-10">
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-h1">Aperçu du tableau de bord Pro</h1>
          <BadgeExemple />
        </div>
        <Encadre ton="alerte" titre="Maquette avec données d'exemple">
          <p>
            Cet écran montre ce que propose l&apos;accompagnement Pro ou Premium. Les chiffres ci-dessous sont des
            exemples, ils ne viennent pas de votre boutique ni d&apos;un client réel.
          </p>
        </Encadre>
      </div>

      <section aria-labelledby="titre-indicateurs" className="flex flex-col gap-4">
        <h2 id="titre-indicateurs" className="text-h3">
          Indicateurs du mois <span className="text-base font-normal text-ink-soft">(exemple)</span>
        </h2>
        <dl className="grid gap-4 md:grid-cols-3">
          {INDICATEURS_EXEMPLE.map((i, n) => (
            <div key={i.libelle} style={{ "--d": `${-n * 7}s` } as CSSProperties} className="rounded-md border border-dashed border-stem bg-cream p-5">
              <dt className="text-sm text-ink-soft">{i.libelle}</dt>
              <dd className="mt-1 font-display text-2xl font-semibold">{i.valeur}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="titre-semaines" className="flex flex-col gap-4">
        <h2 id="titre-semaines" className="text-h3">
          Demandes par semaine <span className="text-base font-normal text-ink-soft">(exemple)</span>
        </h2>
        <table className="w-full max-w-xl border-collapse text-left">
          <caption className="sr-only">Exemple de demandes par semaine, données fictives</caption>
          <thead>
            <tr className="border-b border-linen text-sm text-ink-soft">
              <th scope="col" className="py-2 font-semibold">Semaine</th>
              <th scope="col" className="py-2 font-semibold">Demandes (exemple)</th>
            </tr>
          </thead>
          <tbody>
            {SEMAINES_EXEMPLE.map((s, n) => (
              <tr key={s.semaine} className="border-b border-linen">
                <th scope="row" className="py-3 pr-4 font-normal">{s.semaine}</th>
                <td className="py-3">
                  <div className="flex items-center gap-3">
                    <span aria-hidden="true" className="grandit h-3 rounded-xs bg-forest" style={{ width: `${(s.demandes / max) * 160}px`, "--d": `${n * 2}s` } as CSSProperties} />
                    <span>{s.demandes}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <div className="flex flex-wrap gap-3">
        <BoutonLien href="/accompagnement">Découvrir l&apos;accompagnement</BoutonLien>
        <BoutonLien href="/liste-attente" variante="contour">
          Rejoindre la liste d&apos;attente
        </BoutonLien>
      </div>
    </div>
  );
}
