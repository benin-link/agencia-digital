import { useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import { Check, ChevronDown, CircleAlert } from "@/components/icones";

/*
 * Champs de formulaire (DESIGN.md 7.3) : étiquette toujours visible, aide dessous, hauteur 48 px,
 * bordure 1.5 px stem, texte 16 px. Erreur : bordure, icône et message en texte (rôle alert),
 * jamais signalée par la couleur seule.
 */

interface BaseChamp {
  label: string;
  aide?: string;
  erreur?: string;
  /** Affiche la mention « obligatoire » à côté de l'étiquette. */
  obligatoire?: boolean;
  /** Texte de la mention, par défaut « obligatoire ». */
  mentionObligatoire?: string;
  /** Bordure et icône de succès. */
  succes?: boolean;
}

const CLASSE_CONTROLE =
  "w-full rounded-sm border-[1.5px] border-stem bg-cream px-3 text-base text-ink placeholder:text-ink-pale hover:border-ink-soft focus-visible:border-forest disabled:cursor-default disabled:border-linen disabled:bg-sand disabled:text-ink-pale aria-[invalid=true]:border-danger";

function Enveloppe({
  id,
  base,
  children,
  className,
}: {
  id: string;
  base: BaseChamp;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={id} className="text-sm font-semibold text-ink">
        {base.label}
        {base.obligatoire ? (
          <span className="font-normal text-ink-soft">{` (${base.mentionObligatoire ?? "obligatoire"})`}</span>
        ) : null}
      </label>
      {children}
      {base.aide ? (
        <p id={`${id}-aide`} className="text-sm text-ink-soft">
          {base.aide}
        </p>
      ) : null}
      <MessageErreur id={`${id}-erreur`}>{base.erreur}</MessageErreur>
    </div>
  );
}

/** Message d'erreur accessible : rôle alert, icône et texte. N'affiche rien sans message. */
export function MessageErreur({ id, children }: { id?: string; children?: string }) {
  if (!children) return null;
  return (
    <p id={id} role="alert" className="flex items-start gap-1.5 text-sm font-medium text-danger">
      <CircleAlert size={16} strokeWidth={1.75} aria-hidden="true" className="mt-0.5 shrink-0" />
      <span>{children}</span>
    </p>
  );
}

function liens(id: string, base: BaseChamp) {
  const ids = [base.aide ? `${id}-aide` : null, base.erreur ? `${id}-erreur` : null].filter(Boolean);
  return ids.length ? ids.join(" ") : undefined;
}

function IconeSucces() {
  return (
    <Check
      size={18}
      strokeWidth={1.75}
      aria-hidden="true"
      className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-success"
    />
  );
}

export interface ChampProps extends BaseChamp, Omit<InputHTMLAttributes<HTMLInputElement>, "id"> {
  id?: string;
  /** Préfixe affiché dans le champ, par exemple « +229 » pour un numéro de téléphone. */
  prefixe?: string;
}

/** Champ de saisie sur une ligne. */
export function Champ({
  id: idFourni,
  label,
  aide,
  erreur,
  obligatoire,
  mentionObligatoire,
  succes,
  prefixe,
  className,
  ...reste
}: ChampProps) {
  const auto = useId();
  const id = idFourni ?? auto;
  const base: BaseChamp = { label, aide, erreur, obligatoire, mentionObligatoire, succes };
  const invalide = erreur ? true : undefined;

  const champ = prefixe ? (
    <div
      className={cn(
        "flex h-12 items-center rounded-sm border-[1.5px] bg-cream hover:border-ink-soft focus-within:border-forest focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-forest",
        erreur ? "border-danger" : succes ? "border-success" : "border-stem",
      )}
    >
      <span className="select-none pl-3 pr-2 font-semibold text-ink-soft">{prefixe}</span>
      <input
        id={id}
        aria-invalid={invalide}
        aria-describedby={liens(id, base)}
        required={obligatoire}
        className="h-full min-w-0 flex-1 bg-transparent px-1 pr-3 text-base text-ink outline-none placeholder:text-ink-pale disabled:text-ink-pale"
        {...reste}
      />
    </div>
  ) : (
    <div className="relative">
      <input
        id={id}
        aria-invalid={invalide}
        aria-describedby={liens(id, base)}
        required={obligatoire}
        className={cn(CLASSE_CONTROLE, "h-12", succes && !erreur && "border-success pr-10", className)}
        {...reste}
      />
      {succes && !erreur ? <IconeSucces /> : null}
    </div>
  );

  return (
    <Enveloppe id={id} base={base}>
      {champ}
    </Enveloppe>
  );
}

export interface ZoneTexteProps extends BaseChamp, Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "id"> {
  id?: string;
}

/** Zone de texte sur plusieurs lignes. */
export function ZoneTexte({
  id: idFourni,
  label,
  aide,
  erreur,
  obligatoire,
  mentionObligatoire,
  succes,
  className,
  rows = 3,
  ...reste
}: ZoneTexteProps) {
  const auto = useId();
  const id = idFourni ?? auto;
  const base: BaseChamp = { label, aide, erreur, obligatoire, mentionObligatoire, succes };
  return (
    <Enveloppe id={id} base={base}>
      <textarea
        id={id}
        rows={rows}
        aria-invalid={erreur ? true : undefined}
        aria-describedby={liens(id, base)}
        required={obligatoire}
        className={cn(CLASSE_CONTROLE, "min-h-28 py-3", succes && !erreur && "border-success", className)}
        {...reste}
      />
    </Enveloppe>
  );
}

export interface SelectionProps extends BaseChamp, Omit<SelectHTMLAttributes<HTMLSelectElement>, "id"> {
  id?: string;
  options: { valeur: string; libelle: string }[];
  /** Première option vide, par exemple « Choisir ». */
  placeholder?: string;
}

/** Liste déroulante native (fiable sur mobile). */
export function Selection({
  id: idFourni,
  label,
  aide,
  erreur,
  obligatoire,
  mentionObligatoire,
  succes,
  options,
  placeholder,
  className,
  ...reste
}: SelectionProps) {
  const auto = useId();
  const id = idFourni ?? auto;
  const base: BaseChamp = { label, aide, erreur, obligatoire, mentionObligatoire, succes };
  return (
    <Enveloppe id={id} base={base}>
      <div className="relative">
        <select
          id={id}
          aria-invalid={erreur ? true : undefined}
          aria-describedby={liens(id, base)}
          required={obligatoire}
          className={cn(CLASSE_CONTROLE, "h-12 appearance-none pr-10", succes && !erreur && "border-success", className)}
          {...reste}
        >
          {placeholder !== undefined ? <option value="">{placeholder}</option> : null}
          {options.map((o) => (
            <option key={o.valeur} value={o.valeur}>
              {o.libelle}
            </option>
          ))}
        </select>
        <ChevronDown
          size={18}
          strokeWidth={1.75}
          aria-hidden="true"
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-ink-soft"
        />
      </div>
    </Enveloppe>
  );
}

export interface CaseACocherProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "id" | "type"> {
  id?: string;
  /** Texte de la case, peut contenir un lien. */
  label: ReactNode;
  erreur?: string;
}

/** Case à cocher avec zone tactile de 44 px et message d'erreur accessible. */
export function CaseACocher({ id: idFourni, label, erreur, className, ...reste }: CaseACocherProps) {
  const auto = useId();
  const id = idFourni ?? auto;
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className={cn("flex min-h-11 cursor-pointer items-start gap-3 text-base text-ink", className)}>
        <input
          id={id}
          type="checkbox"
          aria-invalid={erreur ? true : undefined}
          aria-describedby={erreur ? `${id}-erreur` : undefined}
          className="mt-0.5 size-6 shrink-0 cursor-pointer accent-forest"
          {...reste}
        />
        <span>{label}</span>
      </label>
      <MessageErreur id={`${id}-erreur`}>{erreur}</MessageErreur>
    </div>
  );
}

export interface OptionChoix {
  valeur: string;
  libelle: string;
}

export interface GroupeChoixProps {
  id?: string;
  legende: string;
  aide?: string;
  erreur?: string;
  obligatoire?: boolean;
  mentionObligatoire?: string;
  type: "radio" | "checkbox";
  name: string;
  options: OptionChoix[];
  valeurs: string[];
  onChange: (valeurs: string[]) => void;
}

/** Groupe de cases à cocher ou de boutons radio, dans un fieldset avec légende. */
export function GroupeChoix({
  id: idFourni,
  legende,
  aide,
  erreur,
  obligatoire,
  mentionObligatoire,
  type,
  name,
  options,
  valeurs,
  onChange,
}: GroupeChoixProps) {
  const auto = useId();
  const id = idFourni ?? auto;
  const describedby = [aide ? `${id}-aide` : null, erreur ? `${id}-erreur` : null].filter(Boolean).join(" ") || undefined;

  function basculer(valeur: string) {
    if (type === "radio") onChange([valeur]);
    else onChange(valeurs.includes(valeur) ? valeurs.filter((v) => v !== valeur) : [...valeurs, valeur]);
  }

  return (
    <fieldset id={id} aria-describedby={describedby} className="flex flex-col gap-1.5">
      <legend className="mb-1.5 text-sm font-semibold text-ink">
        {legende}
        {obligatoire ? (
          <span className="font-normal text-ink-soft">{` (${mentionObligatoire ?? "obligatoire"})`}</span>
        ) : null}
      </legend>
      {aide ? (
        <p id={`${id}-aide`} className="text-sm text-ink-soft">
          {aide}
        </p>
      ) : null}
      <div
        className={
          type === "checkbox" && options.length > 4
            ? "grid grid-cols-2 gap-x-4 sm:gap-x-6 lg:grid-cols-3"
            : type === "radio"
              ? "flex flex-col lg:flex-row lg:flex-wrap lg:gap-x-6"
              : "flex flex-col"
        }
      >
        {options.map((o, i) => (
          <label key={o.valeur} className="flex min-h-11 cursor-pointer items-center gap-3 text-base text-ink">
            <input
              type={type}
              name={name}
              value={o.valeur}
              data-premier={i === 0 ? "" : undefined}
              checked={valeurs.includes(o.valeur)}
              onChange={() => basculer(o.valeur)}
              aria-invalid={erreur ? true : undefined}
              className="size-6 shrink-0 cursor-pointer accent-forest"
            />
            <span>{o.libelle}</span>
          </label>
        ))}
      </div>
      <MessageErreur id={`${id}-erreur`}>{erreur}</MessageErreur>
    </fieldset>
  );
}
