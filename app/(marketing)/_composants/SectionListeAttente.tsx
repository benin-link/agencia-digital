import type { ReactNode } from "react";
import type { SurtitreSection } from "@/components/marketing/Section";
import { ListeAttente } from "@/components/marketing/ListeAttente";
import { CHAMPS_LISTE_ATTENTE, LISTE_ATTENTE } from "@/content/liste-attente";
import { envoyerListeAttente } from "../liste-attente/actions";

/** Formulaire de liste d'attente relié à l'action serveur. Le titre est celui de la page qui l'affiche. */
export function SectionListeAttente({
  titre = LISTE_ATTENTE.titre,
  texte = LISTE_ATTENTE.texte,
  surtitre,
  complement,
  sombre,
}: {
  titre?: string;
  texte?: string;
  surtitre?: SurtitreSection;
  complement?: ReactNode;
  sombre?: boolean;
}) {
  return (
    <ListeAttente
      titre={titre}
      texte={texte}
      champs={CHAMPS_LISTE_ATTENTE}
      consentement={LISTE_ATTENTE.consentement}
      bouton={LISTE_ATTENTE.bouton}
      sousBouton={LISTE_ATTENTE.sousBouton}
      messages={LISTE_ATTENTE.messages}
      prefixeTelephone={LISTE_ATTENTE.prefixeTelephone}
      onEnvoyer={envoyerListeAttente}
      surtitre={surtitre}
      complement={complement}
      sombre={sombre}
    />
  );
}
