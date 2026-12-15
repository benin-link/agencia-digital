import { NextResponse, type NextRequest } from "next/server";
import { contexteUtilisateur, boutiqueDuVendeur } from "@/lib/supabase/server";
import { MESSAGE_SERVICE_NON_CONFIGURE, supabaseConfigure } from "@/lib/supabase/config";
import { dedupliquerClients, nomFichierCSV, versCSV } from "@/lib/export-csv";
import { ipDepuisEntetes, limiter, MESSAGE_TROP_DE_TENTATIVES } from "@/lib/limitation-debit";
import { LIBELLES_STATUT_COMMANDE } from "@/lib/validation/commande";
import type { Commande, CommandeLigne, Produit } from "@/types/database";

// GET /api/export/produits | commandes | clients : CSV des données du vendeur
// connecté. Lecture avec la session du vendeur, donc soumise à la RLS.

const TYPES = ["produits", "commandes", "clients"] as const;
type TypeExport = (typeof TYPES)[number];

function texte(message: string, statut: number) {
  return new NextResponse(message, { status: statut, headers: { "content-type": "text/plain; charset=utf-8" } });
}

export async function GET(request: NextRequest, ctx: RouteContext<"/api/export/[type]">) {
  const { type } = await ctx.params;
  if (!TYPES.includes(type as TypeExport)) return texte("Type d'export inconnu.", 404);
  if (!supabaseConfigure()) return texte(MESSAGE_SERVICE_NON_CONFIGURE, 503);

  const ip = ipDepuisEntetes(request.headers);
  if (!limiter(`export:${ip}`, 20, 10 * 60 * 1000).autorise) return texte(MESSAGE_TROP_DE_TENTATIVES, 429);

  const session = await contexteUtilisateur();
  if (!session) return texte("Connectez-vous pour exporter vos données.", 401);
  const boutique = await boutiqueDuVendeur(session);
  if (!boutique) return texte("Aucune boutique pour ce compte.", 404);

  let csv: string;
  if (type === "produits") {
    const { data, error } = await session.supabase
      .from("produits")
      .select("*")
      .eq("boutique_id", boutique.id)
      .order("ordre")
      .order("created_at");
    if (error) return texte("Export impossible pour le moment.", 500);
    csv = versCSV<Produit>(
      [
        { entete: "Nom", valeur: (p) => p.nom },
        { entete: "Description", valeur: (p) => p.description },
        { entete: "Prix (FCFA)", valeur: (p) => p.prix },
        { entete: "Prix sur demande", valeur: (p) => p.prix == null },
        { entete: "Durée (minutes)", valeur: (p) => p.duree_minutes },
        { entete: "Catégorie", valeur: (p) => p.categorie },
        { entete: "Visible", valeur: (p) => p.disponible },
        { entete: "Photo", valeur: (p) => p.image_url },
        { entete: "Créé le", valeur: (p) => p.created_at },
      ],
      data ?? [],
    );
  } else {
    const { data, error } = await session.supabase
      .from("commandes")
      .select("*, commande_lignes(*)")
      .eq("boutique_id", boutique.id)
      .order("created_at", { ascending: false })
      .limit(10000);
    if (error) return texte("Export impossible pour le moment.", 500);
    const commandes = (data ?? []) as (Commande & { commande_lignes: CommandeLigne[] })[];
    if (type === "commandes") {
      csv = versCSV(
        [
          { entete: "Référence", valeur: (c) => c.reference },
          { entete: "Type", valeur: (c) => (c.type === "rendez_vous" ? "Rendez-vous" : "Commande") },
          { entete: "Date", valeur: (c) => c.created_at },
          { entete: "Statut", valeur: (c) => LIBELLES_STATUT_COMMANDE[c.statut] },
          { entete: "Client", valeur: (c) => c.client_nom },
          { entete: "Téléphone", valeur: (c) => c.client_telephone },
          { entete: "Quartier", valeur: (c) => c.client_quartier },
          { entete: "Rendez-vous souhaité", valeur: (c) => c.rdv_souhaite_at },
          {
            entete: "Articles",
            valeur: (c) => c.commande_lignes.map((l) => `${l.quantite} x ${l.nom_produit}`).join(" | "),
          },
          { entete: "Total estimé (FCFA)", valeur: (c) => c.total_estime },
          { entete: "Note", valeur: (c) => c.note },
        ],
        commandes,
      );
    } else {
      csv = versCSV(
        [
          { entete: "Nom", valeur: (c) => c.nom },
          { entete: "Téléphone", valeur: (c) => c.telephone },
          { entete: "Quartier", valeur: (c) => c.quartier },
          { entete: "Nombre de commandes", valeur: (c) => c.nombre_commandes },
          { entete: "Première commande", valeur: (c) => c.premiere_commande },
          { entete: "Dernière commande", valeur: (c) => c.derniere_commande },
        ],
        dedupliquerClients(commandes),
      );
    }
  }

  return new NextResponse(csv, {
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": `attachment; filename="${nomFichierCSV(boutique.slug, type, new Date())}"`,
      "cache-control": "no-store",
    },
  });
}
