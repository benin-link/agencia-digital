import { NextResponse, type NextRequest } from "next/server";
import { creerClientService } from "@/lib/supabase/admin";
import { MESSAGE_SERVICE_NON_CONFIGURE } from "@/lib/supabase/config";
import { ipDepuisEntetes, limiter, MESSAGE_TROP_DE_TENTATIVES } from "@/lib/limitation-debit";
import { schemaCommande } from "@/lib/validation/commande";
import { lienWhatsApp, messageCommande, messageRendezVous, LIBELLES_PAIEMENT } from "@/lib/whatsapp";

// POST /api/commandes : enregistre une intention de commande ou de rendez-vous
// puis renvoie le lien wa.me prérempli. Le navigateur n'envoie que des
// identifiants de produits et des quantités ; public.creer_commande() relit
// noms et prix en base (clé de service, côté serveur uniquement).
// Aucun paiement ne transite ici.

const TAILLE_MAX_CORPS = 16 * 1024;

function erreur(message: string, statut: number) {
  return NextResponse.json({ ok: false, erreur: message }, { status: statut });
}

export async function POST(request: NextRequest) {
  // 1. Limitation de débit par IP : 10 envois par 10 minutes.
  const ip = ipDepuisEntetes(request.headers);
  const limite = limiter(`commandes:${ip}`, 10, 10 * 60 * 1000);
  if (!limite.autorise) {
    return NextResponse.json(
      { ok: false, erreur: MESSAGE_TROP_DE_TENTATIVES },
      { status: 429, headers: { "Retry-After": String(Math.ceil(limite.reessayerDansMs / 1000)) } },
    );
  }

  // 2. Corps JSON borné et validé.
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return erreur("Requête invalide.", 415);
  }
  const texte = await request.text();
  if (texte.length > TAILLE_MAX_CORPS) return erreur("Requête trop volumineuse.", 413);
  let brut: unknown;
  try {
    brut = JSON.parse(texte);
  } catch {
    return erreur("Requête invalide.", 400);
  }
  const analyse = schemaCommande.safeParse(brut);
  if (!analyse.success) {
    return erreur("Certaines informations manquent ou ne sont pas correctes. Vérifiez votre commande.", 422);
  }
  const c = analyse.data;

  // 3. Clé de service (mode dégradé si absente).
  const supabase = creerClientService();
  if (!supabase) return erreur(MESSAGE_SERVICE_NON_CONFIGURE, 503);

  const { data, error } = await supabase.rpc("creer_commande", {
    p_boutique_id: c.boutique_id,
    p_type: c.type,
    p_client_nom: c.client_nom,
    p_lignes: c.lignes,
    p_client_telephone: c.client_telephone,
    p_client_quartier: c.client_quartier || null,
    p_note: c.note || null,
    p_rdv_souhaite_at: c.rdv_souhaite_at,
  });

  if (error) {
    const m = error.message ?? "";
    if (m.includes("boutique_demo")) {
      return erreur("Ceci est une boutique de démonstration : aucune commande n'est enregistrée.", 409);
    }
    if (m.includes("boutique_indisponible")) return erreur("Cette boutique n'accepte pas de commande pour le moment.", 404);
    if (m.includes("produit_indisponible")) {
      return erreur("Un produit de votre commande n'est plus disponible. Retirez-le puis réessayez.", 409);
    }
    if (error.code === "54000" || m.includes("limite_atteinte")) return erreur(MESSAGE_TROP_DE_TENTATIVES, 429);
    if (error.code === "22023") return erreur("Votre commande n'est pas valide. Vérifiez les quantités.", 422);
    console.error("[api/commandes] rpc creer_commande", error.code, m);
    return erreur(
      "Un problème de notre côté. Réessayez dans un instant, et si cela continue, écrivez-nous sur WhatsApp.",
      500,
    );
  }

  const ligne = Array.isArray(data) ? data[0] : null;
  if (!ligne) return erreur("Un problème de notre côté. Réessayez dans un instant.", 500);

  // 4. Message construit à partir des noms et prix relus en base.
  const ids = c.lignes.map((l) => l.produit_id);
  const { data: produits } = await supabase
    .from("produits")
    .select("id, nom, prix")
    .eq("boutique_id", c.boutique_id)
    .in("id", ids);
  const parId = new Map((produits ?? []).map((p) => [p.id, p]));
  const lignesMessage = c.lignes.map((l) => ({
    nom: parId.get(l.produit_id)?.nom ?? "Produit",
    prix: parId.get(l.produit_id)?.prix ?? null,
    quantite: l.quantite,
  }));

  const message =
    c.type === "rendez_vous"
      ? messageRendezVous({
          prestation: lignesMessage.map((l) => l.nom).join(", "),
          jour: c.rdv_jour ?? "",
          heure: c.rdv_heure ?? "",
          clientNom: c.client_nom,
          note: c.note,
          reference: ligne.reference,
        })
      : messageCommande({
          lignes: lignesMessage,
          clientNom: c.client_nom,
          livraisonOuRetrait: c.livraison === "livraison" ? "Livraison" : c.livraison === "retrait" ? "Retrait" : "",
          quartier: c.client_quartier,
          paiement: c.paiement ? LIBELLES_PAIEMENT[c.paiement] : "",
          note: c.note,
          reference: ligne.reference,
        });

  return NextResponse.json({
    ok: true,
    reference: ligne.reference,
    total_estime: ligne.total_estime,
    lien: lienWhatsApp(ligne.whatsapp, message),
    message,
  });
}
