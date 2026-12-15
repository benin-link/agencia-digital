import { cn } from "@/lib/utils";
import { Badge, BadgeProvisoire } from "@/components/ui/Badge";
import { BoutonLien } from "@/components/ui/Bouton";
import { Check } from "@/components/icones";
import { MENTION_TARIF_NON_VALIDE, getTarifAffichable, type Formule } from "@/lib/config/tarifs";

export interface CarteTarifProps {
  /** Identifiant de la formule : le montant est lu dans lib/config/tarifs via getTarifAffichable. */
  formule: Formule;
  /** Phrase d'usage (« Pour : ... »). */
  pour: string;
  inclusions: string[];
  bouton: { libelle: string; href: string };
  /** Carte mise en avant : fond vert encre, badge ocre, ombre profonde. Une seule par écran. */
  miseEnAvant?: boolean;
  /** Texte du badge ocre (« Recommandé »), requis avec miseEnAvant. */
  libelleRecommande?: string;
  /** Formule indisponible : texte pâle, bouton désactivé, badge « Bientôt ». */
  indisponible?: boolean;
  libelleBientot?: string;
  /** Mention affichée avec tout montant (« Prix de départ, provisoires »). */
  mentionPrix?: string;
  libelleProvisoire?: string;
  /** Unité du montant, par défaut « FCFA / mois ». */
  unite?: string;
  /** Connecteurs d'une fourchette : « de 45 000 à 50 000 ». */
  libelleDe?: string;
  libelleA?: string;
  className?: string;
}

function formaterMontant(n: number) {
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

/**
 * Carte tarif (DESIGN.md 7.5). N'affiche aucun montant tant que getTarifAffichable renvoie null :
 * elle affiche alors la mention de tarif non validé. Aucun prix n'est saisi dans ce fichier.
 */
export function CarteTarif({
  formule,
  pour,
  inclusions,
  bouton,
  miseEnAvant,
  libelleRecommande,
  indisponible,
  libelleBientot,
  mentionPrix,
  libelleProvisoire,
  unite = "FCFA / mois",
  libelleDe = "de",
  libelleA = "à",
  className,
}: CarteTarifProps) {
  const tarif = getTarifAffichable(formule);
  const nom = tarif?.nom ?? formule.charAt(0).toUpperCase() + formule.slice(1);
  const min = tarif?.mensualiteMin ?? null;
  const max = tarif?.mensualiteMax ?? null;
  const montant =
    min === null
      ? null
      : max === null || max === min
        ? formaterMontant(min)
        : `${libelleDe} ${formaterMontant(min)} ${libelleA} ${formaterMontant(max)}`;
  const afficheMontant = tarif !== null && montant !== null;

  return (
    <article
      className={cn(
        "flex h-full flex-col rounded-lg p-5 sm:p-6 md:p-7",
        miseEnAvant
          ? "on-dark texture-encre border border-deep text-paper shadow-3"
          : "border border-linen bg-cream text-ink shadow-1 transition-[box-shadow,transform] duration-[180ms] ease-[var(--ease-standard)] hover:-translate-y-0.5 hover:shadow-2",
        indisponible && "text-ink-pale",
        className,
      )}
    >
      <div className="flex min-h-6 flex-wrap items-center gap-2">
        {miseEnAvant && libelleRecommande ? <Badge variante="ocre">{libelleRecommande}</Badge> : null}
        {indisponible && libelleBientot ? <Badge variante="neutre">{libelleBientot}</Badge> : null}
        {afficheMontant && libelleProvisoire ? <BadgeProvisoire libelle={libelleProvisoire} /> : null}
      </div>

      <h3 className="mt-3 text-h3">{nom}</h3>

      <div className="mt-4">
        {afficheMontant ? (
          <>
            <p className="font-display text-h2 font-semibold tabular-nums">
              {montant}
              <span className="ml-2 font-sans text-base font-normal">{unite}</span>
            </p>
            {mentionPrix ? (
              <p className={cn("mt-1 text-sm", miseEnAvant ? "text-mist" : "text-ink-soft")}>{mentionPrix}</p>
            ) : null}
          </>
        ) : (
          // Sans montant validé : une mention discrète, pas un faux prix en gros caractères
          // qui concurrence le nom de la formule (revue QA).
          <p className="text-base font-semibold">{MENTION_TARIF_NON_VALIDE}</p>
        )}
      </div>

      <p className={cn("mt-4", miseEnAvant ? "text-paper" : indisponible ? "text-ink-pale" : "text-ink-soft")}>{pour}</p>

      <ul className="mt-5 flex flex-1 flex-col gap-2 text-[0.9375rem]">
        {inclusions.map((ligne) => (
          <li key={ligne} className="flex items-start gap-3">
            <Check
              size={18}
              strokeWidth={1.75}
              aria-hidden="true"
              className={cn("mt-1 shrink-0", miseEnAvant ? "text-leaf" : "text-meadow")}
            />
            <span>{ligne}</span>
          </li>
        ))}
      </ul>

      <div className="mt-6">
        {indisponible ? (
          <span
            aria-disabled="true"
            className="inline-flex h-11 w-full cursor-default items-center justify-center rounded-sm bg-linen px-5 font-semibold text-ink-pale"
          >
            {bouton.libelle}
          </span>
        ) : (
          <BoutonLien
            href={bouton.href}
            variante={miseEnAvant ? "primaire" : "contour"}
            pleineLargeur
            fleche
          >
            {bouton.libelle}
          </BoutonLien>
        )}
      </div>
    </article>
  );
}
