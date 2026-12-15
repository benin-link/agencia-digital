import { BoutonLien } from "@/components/ui/Bouton";

export default function PageAdmin() {
  return (
    <div className="container-page flex flex-col gap-6 py-10">
      <h1 className="text-h1">Administration</h1>
      <div className="flex flex-wrap gap-3">
        <BoutonLien href="/admin/liste-attente" variante="contour">Liste d&apos;attente</BoutonLien>
        <BoutonLien href="/admin/boutiques" variante="contour">Boutiques</BoutonLien>
        <BoutonLien href="/admin/etudes-de-cas" variante="contour">Études de cas</BoutonLien>
      </div>
    </div>
  );
}
