"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Bouton } from "@/components/ui/Bouton";
import { CaseACocher, Champ, GroupeChoix, MessageErreur, Selection, ZoneTexte } from "@/components/ui/Champ";
import { Check } from "@/components/icones";
import { cn } from "@/lib/utils";
import { Section, TitreSection, type SurtitreSection } from "./Section";

export interface OptionListe {
  valeur: string;
  libelle: string;
  /** Si vrai, un champ « précisez » apparaît quand l'option est choisie. */
  precise?: boolean;
}

export type TypeChamp = "texte" | "telephone" | "selection" | "choix-unique" | "choix-multiple" | "zone";

export interface ChampListe {
  /** Clé unique, reprise dans les valeurs envoyées. */
  cle: string;
  type: TypeChamp;
  label: string;
  aide?: string;
  obligatoire?: boolean;
  options?: OptionListe[];
  /** Étiquette du champ « précisez » (options à `precise`). */
  libellePrecision?: string;
}

export type ValeursListeAttente = Record<string, string | string[] | boolean>;

export interface ResultatEnvoi {
  ok: boolean;
  /** Message d'échec propre à la réponse du serveur, sinon `messages.echec`. */
  message?: string;
}

export interface ListeAttenteProps {
  titre: string;
  texte: string;
  champs: ChampListe[];
  consentement: { label: string };
  bouton: string;
  sousBouton?: string;
  messages: {
    obligatoire: string;
    telephone: string;
    consentement: string;
    /** Résumé lu et affiché quand des champs sont à corriger. */
    resume: string;
    succes: string;
    echec: string;
    libelleChoisir: string;
    mentionObligatoire: string;
  };
  /** Préfixe affiché dans le champ téléphone (« +229 »). */
  prefixeTelephone?: string;
  /** Validation propre au numéro. Par défaut : 8 ou 10 chiffres, indicatif 229 accepté. */
  validerTelephone?: (valeur: string) => boolean;
  /** Fonction d'envoi fournie par la page (action serveur ou autre). Ce composant n'envoie rien lui-même. */
  onEnvoyer: (valeurs: ValeursListeAttente) => Promise<ResultatEnvoi>;
  surtitre?: SurtitreSection;
  /** Bloc affiché sous le texte, dans la colonne collante (par exemple le contact sur l'accueil). */
  complement?: ReactNode;
  /** Version finale de page : section vert encre texturée, très grand titre (le formulaire reste clair). */
  sombre?: boolean;
}

function telephoneParDefaut(valeur: string) {
  const chiffres = valeur.replace(/[\s.\-()]/g, "").replace(/^\+/, "");
  if (!/^\d+$/.test(chiffres)) return false;
  const sans = chiffres.startsWith("229") && chiffres.length > 10 ? chiffres.slice(3) : chiffres;
  return sans.length === 8 || sans.length === 10;
}

/**
 * Formulaire de liste d'attente avec validation côté client. L'envoi réel est délégué à `onEnvoyer`.
 * Erreurs : message sous le champ (rôle alert, icône, texte), résumé en haut, focus sur le premier champ en erreur.
 */
export function ListeAttente({
  titre,
  texte,
  champs,
  consentement,
  bouton,
  sousBouton,
  messages,
  prefixeTelephone,
  validerTelephone = telephoneParDefaut,
  onEnvoyer,
  surtitre,
  complement,
  sombre,
}: ListeAttenteProps) {
  const [valeurs, setValeurs] = useState<Record<string, string | string[]>>({});
  const [accepte, setAccepte] = useState(false);
  const [erreurs, setErreurs] = useState<Record<string, string>>({});
  const [chargement, setChargement] = useState(false);
  const [resultat, setResultat] = useState<"succes" | "echec" | null>(null);
  const [messageEchec, setMessageEchec] = useState<string | undefined>();

  const texteDe = (cle: string) => (valeurs[cle] as string | undefined) ?? "";
  const listeDe = (cle: string) => (valeurs[cle] as string[] | undefined) ?? [];

  function changer(cle: string, valeur: string | string[]) {
    setValeurs((v) => ({ ...v, [cle]: valeur }));
    if (erreurs[cle]) setErreurs((e) => ({ ...e, [cle]: "" }));
  }

  function precisionRequise(champ: ChampListe) {
    const choisies = champ.type === "selection" ? [texteDe(champ.cle)] : listeDe(champ.cle);
    return (champ.options ?? []).some((o) => o.precise && choisies.includes(o.valeur));
  }

  function valider(): Record<string, string> {
    const e: Record<string, string> = {};
    for (const champ of champs) {
      const brute = valeurs[champ.cle];
      const vide = Array.isArray(brute) ? brute.length === 0 : !brute || brute.trim() === "";
      if (champ.obligatoire && vide) {
        e[champ.cle] = messages.obligatoire;
        continue;
      }
      if (champ.type === "telephone" && !vide && !validerTelephone(String(brute))) {
        e[champ.cle] = messages.telephone;
        continue;
      }
      if (precisionRequise(champ) && texteDe(`${champ.cle}_precision`).trim() === "") {
        e[`${champ.cle}_precision`] = messages.obligatoire;
      }
    }
    if (!accepte) e.consentement = messages.consentement;
    return e;
  }

  function mettreFocus(cle: string) {
    const el =
      document.getElementById(`liste-${cle}`) ?? document.getElementById(`liste-${cle}-champ`);
    if (!el) return;
    const premier = el.matches("fieldset") ? el.querySelector<HTMLElement>("input") : el;
    premier?.focus();
  }

  async function soumettre(evt: FormEvent<HTMLFormElement>) {
    evt.preventDefault();
    if (chargement) return;
    const e = valider();
    setErreurs(e);
    const premiere = Object.keys(e).find((k) => e[k]);
    if (premiere) {
      setResultat(null);
      requestAnimationFrame(() => mettreFocus(premiere));
      return;
    }
    setChargement(true);
    setResultat(null);
    try {
      const reponse = await onEnvoyer({ ...valeurs, consentement: accepte });
      setResultat(reponse.ok ? "succes" : "echec");
      setMessageEchec(reponse.ok ? undefined : reponse.message);
    } catch {
      setResultat("echec");
      setMessageEchec(undefined);
    } finally {
      setChargement(false);
    }
  }

  const nombreErreurs = Object.values(erreurs).filter(Boolean).length;

  return (
    <Section id="liste-attente" titreId="titre-liste-attente" ton={sombre ? "sombre" : "paper"}>
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <Reveal className="lg:sticky lg:top-24">
            <TitreSection
              id="titre-liste-attente"
              surtitre={surtitre}
              surSombre={sombre}
              className={sombre ? "text-[clamp(2.5rem,1.4rem+3.6vw,4.25rem)] leading-[1.02]" : undefined}
            >
              {titre}
            </TitreSection>
            <p className={cn("mt-6", sombre ? "text-mist" : "text-ink-soft")}>{texte}</p>
            {complement}
          </Reveal>
        </div>

        <div className="lg:col-span-8">
          {resultat === "succes" ? (
            <div
              role="status"
              className="flex items-start gap-3 rounded-lg border border-success bg-success-bg p-6 text-success"
            >
              <Check size={22} strokeWidth={1.75} aria-hidden="true" className="mt-0.5 shrink-0" />
              <p className="text-lg font-medium">{messages.succes}</p>
            </div>
          ) : (
            <form
              noValidate
              onSubmit={soumettre}
              className="grid gap-6 rounded-lg border border-linen bg-cream p-4 sm:p-6 md:grid-cols-2 md:gap-x-6 md:p-8"
            >
              {nombreErreurs > 0 ? (
                <div role="alert" className="rounded-md border md:col-span-2 border-danger bg-danger-bg p-4 font-medium text-danger">
                  {messages.resume}
                </div>
              ) : null}

              {champs.map((champ) => {
                const id = `liste-${champ.cle}`;
                const erreur = erreurs[champ.cle] || undefined;
                const options = champ.options ?? [];
                const commun = {
                  label: champ.label,
                  aide: champ.aide,
                  erreur,
                  obligatoire: champ.obligatoire,
                  mentionObligatoire: messages.mentionObligatoire,
                };
                let controle;
                if (champ.type === "texte" || champ.type === "telephone") {
                  controle = (
                    <Champ
                      id={id}
                      {...commun}
                      name={champ.cle}
                      type={champ.type === "telephone" ? "tel" : "text"}
                      inputMode={champ.type === "telephone" ? "tel" : undefined}
                      autoComplete={champ.type === "telephone" ? "tel-national" : undefined}
                      prefixe={champ.type === "telephone" ? prefixeTelephone : undefined}
                      value={texteDe(champ.cle)}
                      onChange={(ev) => changer(champ.cle, ev.target.value)}
                      required={false}
                    />
                  );
                } else if (champ.type === "zone") {
                  controle = (
                    <ZoneTexte
                      id={id}
                      {...commun}
                      name={champ.cle}
                      value={texteDe(champ.cle)}
                      onChange={(ev) => changer(champ.cle, ev.target.value)}
                      required={false}
                    />
                  );
                } else if (champ.type === "selection") {
                  controle = (
                    <Selection
                      id={id}
                      {...commun}
                      name={champ.cle}
                      options={options}
                      placeholder={messages.libelleChoisir}
                      value={texteDe(champ.cle)}
                      onChange={(ev) => changer(champ.cle, ev.target.value)}
                      required={false}
                    />
                  );
                } else {
                  controle = (
                    <GroupeChoix
                      id={id}
                      legende={champ.label}
                      aide={champ.aide}
                      erreur={erreur}
                      obligatoire={champ.obligatoire}
                      mentionObligatoire={messages.mentionObligatoire}
                      type={champ.type === "choix-unique" ? "radio" : "checkbox"}
                      name={champ.cle}
                      options={options}
                      valeurs={listeDe(champ.cle)}
                      onChange={(v) => changer(champ.cle, v)}
                    />
                  );
                }
                return (
                  <div
                    key={champ.cle}
                    className={cn(
                      "flex flex-col gap-4",
                      !(champ.type === "texte" || champ.type === "telephone" || champ.type === "selection" || champ.type === "zone") && "md:col-span-2",
                    )}
                  >
                    {controle}
                    {champ.libellePrecision && precisionRequise(champ) ? (
                      <Champ
                        id={`${id}_precision`}
                        label={champ.libellePrecision}
                        name={`${champ.cle}_precision`}
                        value={texteDe(`${champ.cle}_precision`)}
                        onChange={(ev) => changer(`${champ.cle}_precision`, ev.target.value)}
                        erreur={erreurs[`${champ.cle}_precision`] || undefined}
                      />
                    ) : null}
                  </div>
                );
              })}

              <div className="md:col-span-2">
              <CaseACocher
                id="liste-consentement"
                label={consentement.label}
                checked={accepte}
                onChange={(ev) => {
                  setAccepte(ev.target.checked);
                  if (erreurs.consentement) setErreurs((e) => ({ ...e, consentement: "" }));
                }}
                erreur={erreurs.consentement || undefined}
              />
              </div>

              {resultat === "echec" ? <div className="md:col-span-2"><MessageErreur>{messageEchec ?? messages.echec}</MessageErreur></div> : null}

              <div className="md:col-span-2">
                <Bouton type="submit" taille="lg" chargement={chargement} fleche>
                  {bouton}
                </Bouton>
                {sousBouton ? <p className="mt-3 text-sm text-ink-soft">{sousBouton}</p> : null}
              </div>
            </form>
          )}
        </div>
      </div>
    </Section>
  );
}
