import { z } from "zod";
import type { TablesInsert, Enums } from "@/types/database";
import { normaliserTelephone } from "@/lib/telephone";
import { sansAccents, texteCourt, texteFacultatif } from "./communs";

/**
 * Données envoyées par le formulaire de liste d'attente (docs/COPY.md, 1.11).
 * Le formulaire public ne demande pas tout ce que la table `liste_attente`
 * exige (contenus prêts, délai, besoin principal) : `preparerLigneListeAttente`
 * en déduit ou en fixe la valeur et le signale dans `message`, pour que
 * l'équipe sache que ces valeurs ne viennent pas de la personne. Ville, voie,
 * budget et réseau n'ont pas de colonne dédiée : ils sont recopiés dans
 * `message`. (Une migration ajoutant ces colonnes serait plus propre.)
 */
export type DonneesListeAttente = {
  prenom: string;
  whatsapp: string;
  activite: string;
  canaux: string[];
  ville: string;
  voie: string;
  budget: string;
  consentement: boolean;
  nom_boutique?: string;
  reseau?: string;
};

export const schemaListeAttente = z.object({
  prenom: texteCourt(1, 120),
  whatsapp: z.string().trim().min(1).max(30),
  // Libellé + précision libre éventuelle (« Autre : ... ») : jusqu'à 200 caractères.
  activite: texteCourt(1, 200),
  canaux: z
    .union([z.array(z.string().trim().max(60)), z.string().trim().max(60)])
    .transform((v) => (Array.isArray(v) ? v : v ? [v] : []).filter(Boolean))
    .pipe(z.array(z.string()).max(10)),
  ville: texteCourt(1, 200),
  voie: texteCourt(1, 120),
  budget: texteFacultatif(80),
  consentement: z.literal(true),
  nom_boutique: texteFacultatif(120),
  reseau: texteFacultatif(300),
});

type Deduction = {
  metier: Enums<"metier">;
  type_activite: Enums<"type_activite">;
  besoin_principal: Enums<"besoin_principal">;
};

/** Déduit métier, type et besoin à partir du libellé ou du code d'activité. */
export function deduireActivite(activite: string): Deduction {
  const a = sansAccents(activite).toLowerCase();
  if (/(mode|vetement|habit|pagne|tissu)/.test(a))
    return { metier: "mode", type_activite: "vente_en_ligne", besoin_principal: "commandes" };
  if (/(restaur|plat|cuisin|traiteur|patiss)/.test(a))
    return { metier: "restauration", type_activite: "vente_en_ligne", besoin_principal: "commandes" };
  if (/(beaute|coiff|salon|ongle|maquill)/.test(a))
    return { metier: "beaute", type_activite: "prestataire_services", besoin_principal: "rendez_vous" };
  if (/(rendez|service|couture|photo|formation)/.test(a))
    return { metier: "rendez_vous", type_activite: "prestataire_services", besoin_principal: "rendez_vous" };
  if (/(lunette|optique|electro|repar|artisan|creat|bijou)/.test(a))
    return { metier: "autre", type_activite: "vente_en_ligne", besoin_principal: "commandes" };
  return { metier: "autre", type_activite: "autre", besoin_principal: "presenter" };
}

/** Voie choisie : libre-service, accompagnement, ou indécis. */
export function deduireFormule(voie: string): Enums<"formule_souhaitee"> {
  const v = sansAccents(voie).toLowerCase();
  if (/(fasse|agence|accompagn|pour moi|faire pour)/.test(v)) return "ne_sait_pas";
  if (/(moi-meme|moi meme|moi_meme|libre|seul|cree)/.test(v)) return "libre_service";
  return "ne_sait_pas";
}

export type PreparationListeAttente =
  | { ok: true; ligne: TablesInsert<"liste_attente"> }
  | { ok: false; erreur: string };

export function preparerLigneListeAttente(entree: unknown): PreparationListeAttente {
  const r = schemaListeAttente.safeParse(entree);
  if (!r.success) {
    const champ = r.error.issues[0]?.path[0];
    if (champ === "consentement") {
      return { ok: false, erreur: "Merci de cocher la case de consentement pour continuer." };
    }
    return { ok: false, erreur: "Certaines réponses sont manquantes ou trop longues. Vérifiez le formulaire." };
  }
  const d = r.data;

  const tel = normaliserTelephone(d.whatsapp);
  let numero: string;
  let noteNumero = "";
  if (tel.ok) numero = tel.numero;
  else if (tel.raison === "ancien_format") {
    // Pour un simple contact, on convertit l'ancien format et on le signale à l'équipe.
    numero = tel.suggestion;
    noteNumero = "Numéro saisi à l'ancien format à 8 chiffres, converti automatiquement (à vérifier).";
  } else {
    return { ok: false, erreur: "Ce numéro ne semble pas correct. Vérifiez-le, par exemple 01 97 00 00 00." };
  }

  const deduction = deduireActivite(d.activite);
  const lignesMessage = [
    `Activité : ${d.activite}`,
    `Ville : ${d.ville}`,
    `Voie : ${d.voie}`,
    d.budget ? `Budget mensuel : ${d.budget}` : null,
    d.reseau ? `Réseau : ${d.reseau}` : null,
    noteNumero || null,
    "Non demandés par le formulaire (valeurs par défaut) : contenus prêts, délai souhaité ; besoin principal déduit de l'activité.",
  ].filter(Boolean);

  return {
    ok: true,
    ligne: {
      nom: d.prenom,
      telephone_whatsapp: numero,
      nom_activite: (d.nom_boutique || d.activite).slice(0, 120),
      type_activite: deduction.type_activite,
      metier: deduction.metier,
      besoin_principal: deduction.besoin_principal,
      canaux_actuels: d.canaux,
      formule_souhaitee: deduireFormule(d.voie),
      contenus_prets: "non",
      delai_souhaite: "des_que_possible",
      message: lignesMessage.join("\n").slice(0, 1000),
      source: "site:/liste-attente",
      consentement_contact: true,
    },
  };
}
