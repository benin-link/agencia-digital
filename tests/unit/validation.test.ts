import { describe, expect, it } from "vitest";
import {
  schemaBoutique, schemaProduit, schemaCommande, erreurSlug, proposerSlug,
  preparerLigneListeAttente, schemaEtudeDeCas, schemaMoyenPaiement, cheminPhotoProduitValide,
  deduireFormule,
} from "@/lib/validation";

const boutiqueOk = {
  nom: "Chez Awa",
  metier: "mode",
  description: "",
  whatsapp: "01 97 00 00 00",
  quartier: "Akpakpa",
  ville: "",
  couleur_principale: "#0E4430",
  slug: "chez-awa",
  moyens_paiement: [{ type: "mtn_momo", numero: "0196000000", nom_titulaire: "Awa", instructions: "" }],
};

describe("schemaBoutique", () => {
  it("accepte et normalise", () => {
    const r = schemaBoutique.parse(boutiqueOk);
    expect(r.whatsapp).toBe("2290197000000");
    expect(r.ville).toBe("Cotonou");
    expect(r.moyens_paiement[0].numero).toBe("2290196000000");
  });
  it("refuse couleur hors palette, slug réservé, métier inconnu", () => {
    expect(schemaBoutique.safeParse({ ...boutiqueOk, couleur_principale: "#FF00FF" }).success).toBe(false);
    expect(schemaBoutique.safeParse({ ...boutiqueOk, slug: "admin" }).success).toBe(false);
    expect(schemaBoutique.safeParse({ ...boutiqueOk, slug: "demo-x" }).success).toBe(false);
    expect(schemaBoutique.safeParse({ ...boutiqueOk, metier: "lunettes" }).success).toBe(false);
    expect(schemaBoutique.safeParse({ ...boutiqueOk, whatsapp: "97000000" }).success).toBe(false);
  });
  it("Mobile Money : numéro obligatoire sauf espèces", () => {
    expect(schemaMoyenPaiement.safeParse({ type: "moov_money", numero: "" }).success).toBe(false);
    expect(schemaMoyenPaiement.safeParse({ type: "especes", numero: "" }).success).toBe(true);
  });
});

describe("slug", () => {
  it("propose et vérifie", () => {
    expect(proposerSlug("Chez Awa & Fils, Cotonou")).toBe("chez-awa-fils-cotonou");
    expect(proposerSlug("Épicerie Ébène")).toBe("epicerie-ebene");
    expect(erreurSlug("ab")).not.toBeNull();
    expect(erreurSlug("Chez-Awa")).not.toBeNull();
    expect(erreurSlug("chez--awa")).not.toBeNull();
    expect(erreurSlug("chez-awa")).toBeNull();
  });
});

describe("schemaProduit", () => {
  it("prix vide = sur demande", () => {
    const r = schemaProduit.parse({ nom: "Robe", description: "", prix: "", duree_minutes: "", categorie: "", disponible: true, image_url: null });
    expect(r.prix).toBeNull();
    expect(r.duree_minutes).toBeNull();
  });
  it("refuse un prix non numérique", () => {
    expect(schemaProduit.safeParse({ nom: "Robe", description: "", prix: "10,5", duree_minutes: "", categorie: "", disponible: true, image_url: null }).success).toBe(false);
  });
  it("chemins photo", () => {
    const b = "d0000000-0000-4000-8000-000000000001";
    expect(cheminPhotoProduitValide(b, `${b}/produits/d1000000-0000-4000-8000-000000000101.webp`)).toBe(true);
    expect(cheminPhotoProduitValide(b, `autre/produits/d1000000-0000-4000-8000-000000000101.webp`)).toBe(false);
    expect(cheminPhotoProduitValide(b, `${b}/produits/../logo.webp`)).toBe(false);
  });
});

describe("schemaCommande", () => {
  const base = {
    boutique_id: "d0000000-0000-4000-8000-000000000002",
    type: "commande",
    client_nom: "Awa",
    lignes: [
      { produit_id: "d1000000-0000-4000-8000-000000000201", quantite: 2 },
      { produit_id: "d1000000-0000-4000-8000-000000000201", quantite: 1 },
    ],
  };
  it("fusionne les lignes et n'accepte aucun prix", () => {
    const r = schemaCommande.parse(base);
    expect(r.lignes).toEqual([{ produit_id: "d1000000-0000-4000-8000-000000000201", quantite: 3 }]);
    expect(schemaCommande.safeParse({ ...base, total: 1 }).success).toBe(false);
    expect(schemaCommande.safeParse({ ...base, lignes: [{ produit_id: base.lignes[0].produit_id, quantite: 1, prix: 1 }] }).success).toBe(false);
  });
  it("refuse quantités et identifiants invalides", () => {
    expect(schemaCommande.safeParse({ ...base, lignes: [] }).success).toBe(false);
    expect(schemaCommande.safeParse({ ...base, lignes: [{ produit_id: "x", quantite: 1 }] }).success).toBe(false);
    expect(schemaCommande.safeParse({ ...base, lignes: [{ produit_id: base.lignes[0].produit_id, quantite: 0 }] }).success).toBe(false);
  });
  it("rendez-vous : date en heure du Bénin", () => {
    const r = schemaCommande.parse({ ...base, type: "rendez_vous", rdv_jour: "2026-12-15", rdv_heure: "09:30" });
    expect(r.rdv_souhaite_at).toBe("2026-12-15T08:30:00.000Z");
    expect(schemaCommande.safeParse({ ...base, type: "rendez_vous" }).success).toBe(false);
  });
  it("téléphone client facultatif mais valide", () => {
    expect(schemaCommande.parse({ ...base, client_telephone: "01 97 00 00 00" }).client_telephone).toBe("2290197000000");
    expect(schemaCommande.safeParse({ ...base, client_telephone: "12" }).success).toBe(false);
  });
});

describe("liste d'attente", () => {
  const ok = {
    prenom: "Awa K.",
    whatsapp: "01 97 00 00 00",
    activite: "Mode et vêtements",
    canaux: ["WhatsApp", "TikTok"],
    ville: "Cotonou",
    voie: "Je veux créer ma boutique moi-même",
    budget: "De 10 000 à 20 000 FCFA",
    consentement: true,
  };
  it("prépare une ligne conforme au schéma", () => {
    const r = preparerLigneListeAttente(ok);
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.ligne).toMatchObject({
      nom: "Awa K.",
      telephone_whatsapp: "2290197000000",
      metier: "mode",
      type_activite: "vente_en_ligne",
      formule_souhaitee: "libre_service",
      consentement_contact: true,
      canaux_actuels: ["WhatsApp", "TikTok"],
    });
    expect(r.ligne.message).toContain("Ville : Cotonou");
    expect(Object.keys(r.ligne)).not.toContain("statut");
  });
  it("refuse sans consentement ou numéro invalide", () => {
    expect(preparerLigneListeAttente({ ...ok, consentement: false }).ok).toBe(false);
    expect(preparerLigneListeAttente({ ...ok, whatsapp: "12" }).ok).toBe(false);
  });
  it("convertit l'ancien format et le signale", () => {
    const r = preparerLigneListeAttente({ ...ok, whatsapp: "97000000" });
    expect(r.ok && r.ligne.telephone_whatsapp).toBe("2290197000000");
    expect(r.ok && r.ligne.message).toContain("ancien format");
  });
  it("accepte une activité précisée longue (libellé + précision)", () => {
    const r = preparerLigneListeAttente({ ...ok, activite: `Services (couture, photo, formation, autre) : ${"x".repeat(120)}` });
    expect(r.ok && r.ligne.nom_activite.length).toBe(120);
  });
  it("voie agence", () => {
    expect(deduireFormule("Je veux que [NOM] la fasse pour moi")).toBe("ne_sait_pas");
  });
});

describe("étude de cas", () => {
  it("publication bloquée sans accord", () => {
    const e = { slug: "a", nom_client: "X", activite: "", metier: "", formule: "", probleme: "", solution: "", temoignage: "", accord_client_le: "", publie: true, mesures: [] };
    expect(schemaEtudeDeCas.safeParse(e).success).toBe(false);
    expect(schemaEtudeDeCas.safeParse({ ...e, accord_client_le: "2026-12-01" }).success).toBe(true);
  });
});
