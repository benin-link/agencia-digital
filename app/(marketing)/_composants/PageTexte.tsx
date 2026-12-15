import { EnTetePage } from "./EnTetePage";
import type { PageLegale } from "@/content/legal";

/** Mise en page d'un texte long (pages légales) : colonne de lecture, titres de section, listes. */
export function PageTexte({ page }: { page: PageLegale }) {
  return (
    <>
      <EnTetePage titre={page.titre} introduction={page.intro} />
      <section className="bg-paper pb-[var(--section-y)]">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <p className="text-sm text-ink-soft lg:col-span-3">{page.miseAJour}</p>
          <div className="flex flex-col gap-10 lg:col-span-8">
            {page.sections.map((s) => (
              <section key={s.titre} aria-labelledby={`t-${encodeURIComponent(s.titre)}`}>
                <h2 id={`t-${encodeURIComponent(s.titre)}`} className="text-h3">
                  {s.titre}
                </h2>
                {s.paragraphes?.map((p) => (
                  <p key={p} className="mt-3 text-ink-soft">
                    {p}
                  </p>
                ))}
                {s.liste ? (
                  <ul className="mt-3 flex list-disc flex-col gap-2 pl-5 text-ink-soft marker:text-meadow">
                    {s.liste.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
