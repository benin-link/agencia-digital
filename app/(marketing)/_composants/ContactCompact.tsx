import Link from "next/link";
import { cn } from "@/lib/utils";
import { CONTACT_TEXTES, coordonnees, lienWhatsApp } from "@/content/contact";

/** Bloc contact compact (colonne collante de la liste d'attente, sur l'accueil). */
export function ContactCompact({ titre = CONTACT_TEXTES.titre, surSombre }: { titre?: string; surSombre?: boolean }) {
  const wa = lienWhatsApp();
  const lignes = coordonnees().filter((c) => c.valeur.trim().length > 0);
  return (
    <div id="contact" className={cn("mt-10 border-t pt-6", surSombre ? "border-forest" : "border-ink")}>
      <h3 className="text-h3">{titre}</h3>
      <p className={cn("mt-3 text-sm", surSombre ? "text-mist" : "text-ink-soft")}>{CONTACT_TEXTES.texte}</p>
      {lignes.length > 0 ? (
        <dl className={cn("mt-4 divide-y border-y text-sm", surSombre ? "divide-forest border-forest" : "divide-linen border-linen")}>
          {lignes.map((c) => (
            <div key={c.libelle} className="flex justify-between gap-4 py-2.5">
              <dt className={cn("font-semibold", surSombre ? "text-paper" : "text-ink")}>{c.libelle}</dt>
              <dd className={cn("text-right", surSombre ? "text-mist" : "text-ink-soft")}>
                {c.href ? (
                  <a href={c.href} className={cn("lien-trace", surSombre ? "text-sprout" : "text-meadow")}>
                    {c.valeur}
                  </a>
                ) : (
                  c.valeur
                )}
              </dd>
            </div>
          ))}
        </dl>
      ) : null}
      <p className="mt-4">
        {wa ? (
          <a href={wa} target="_blank" rel="noopener noreferrer" className={cn("lien-trace inline-flex min-h-11 items-center font-semibold", surSombre ? "text-sprout" : "text-meadow")}>
            {CONTACT_TEXTES.libelleWhatsApp}
          </a>
        ) : (
          <Link href="/contact" className={cn("lien-trace inline-flex min-h-11 items-center font-semibold", surSombre ? "text-sprout" : "text-meadow")}>
            Page contact
          </Link>
        )}
      </p>
    </div>
  );
}
