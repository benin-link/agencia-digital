import { notFound } from "next/navigation";

/*
 * Détail d'une étude de cas. Aucune étude n'est publiée à ce jour : toute adresse renvoie la page « introuvable ».
 * À brancher sur la table etudes_de_cas (publie = true, accord_client_at renseigné) quand une étude réelle existera.
 */
/** Paramètre factice : il ne correspond à aucune étude, la page répond « introuvable ». Remplacer par les slugs publiés. */
export function generateStaticParams() {
  return [{ slug: "aucune" }];
}

export default async function PageEtudeDeCas({ params }: PageProps<"/etudes-de-cas/[slug]">) {
  await params;
  notFound();
}
