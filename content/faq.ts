import { SITE } from "@/lib/config/marque";

/** Questions fréquentes (COPY.md 1.10). */

const N = SITE.nom;

export const FAQ = {
  titre: "Questions fréquentes",
  questions: [
    {
      question: "Combien de temps pour avoir ma boutique ?",
      reponse: `Si vous la créez vous-même, quelques minutes suffisent pour une première version, le temps d'ajouter vos produits. Si ${N} la fait pour vous, le délai dépend de la rapidité à laquelle vous nous envoyez vos photos et vos textes. Nous vous annonçons une date au début.`,
    },
    {
      question: "Dois-je savoir utiliser un ordinateur ?",
      reponse: "Non. Un téléphone suffit. Si vous êtes bloqué, écrivez-nous sur WhatsApp.",
    },
    {
      question: "Comment mes clients me paient-ils ?",
      reponse:
        "Vous choisissez : mobile money, paiement à la livraison ou espèces. Chaque commande arrive avec les informations nécessaires. Voir la section « Moyens de paiement » pour ce qui est disponible.",
    },
    {
      question: "Pourquoi un abonnement mensuel et pas un prix unique ?",
      reponse:
        "Parce qu'un gros paiement d'un coup décourage beaucoup de petits commerçants. L'abonnement comprend le site, l'hébergement, la maintenance et l'assistance. Vous payez par petits montants, et vous êtes suivi.",
    },
    {
      question: "Le nom de domaine est-il vraiment à moi ?",
      reponse: `Oui. Avec la formule gérée par ${N}, il est enregistré à votre nom dès le départ. Même si vous arrêtez, il reste à vous.`,
    },
    {
      question: "Que se passe-t-il si j'arrête l'abonnement ?",
      reponse:
        "Vous prévenez 30 jours à l'avance par écrit, après la période de démarrage indiquée dans votre contrat. Vous pouvez alors racheter votre site, à un prix connu d'avance, ou le faire retirer et repartir avec votre domaine, vos logos, vos photos et vos textes.",
    },
    {
      question: "Les prix affichés sont-ils définitifs ?",
      reponse:
        "Non, ils sont provisoires. Nous vérifions d'abord auprès d'entrepreneurs de Cotonou ce qui est juste pour eux. Si un prix change, les inscrits sur la liste d'attente sont prévenus avant, et le prix signé dans votre contrat ne change pas pendant votre engagement.",
    },
    {
      question: "Puis-je commencer seul, puis passer à l'agence ?",
      reponse: `Oui. Vous pouvez créer votre boutique vous-même, puis demander à ${N} de prendre le relais plus tard. Écrivez-nous, nous regardons ensemble ce qu'il faut.`,
    },
  ],
};
