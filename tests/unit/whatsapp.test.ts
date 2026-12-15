import { describe, expect, it } from "vitest";
import { lienWhatsApp, messageCommande, messageRendezVous, formaterJour, formaterHeure, tronquer } from "@/lib/whatsapp";

describe("lienWhatsApp", () => {
  it("construit un lien wa.me avec message encodé", () => {
    const l = lienWhatsApp("+229 01 97 00 00 00", "Bonjour, j'ai 2 x Robe & sac ?\nMerci");
    expect(l.startsWith("https://wa.me/2290197000000?text=")).toBe(true);
    const texte = decodeURIComponent(l.split("?text=")[1]);
    expect(texte).toBe("Bonjour, j'ai 2 x Robe & sac ?\nMerci");
  });
  it("encode accents, sauts de ligne et caractères spéciaux", () => {
    const l = lienWhatsApp("2290197000000", "Épicé à 100 % #1 + é");
    expect(l).toContain("%C3%89pic%C3%A9");
    expect(l).toContain("%25");
    expect(l).toContain("%23");
    expect(l).toContain("%2B");
  });
  it("sans message", () => {
    expect(lienWhatsApp("2290197000000")).toBe("https://wa.me/2290197000000");
  });
});

describe("messageCommande", () => {
  it("suit le gabarit de COPY.md", () => {
    const m = messageCommande({
      lignes: [
        { nom: "Robe en wax", quantite: 2, prix: 12000 },
        { nom: "Sac en tissu", quantite: 1, prix: 4500 },
      ],
      clientNom: "Awa",
      livraisonOuRetrait: "Livraison",
      quartier: "Akpakpa",
      paiement: "MTN MoMo",
      reference: "A7K3",
    });
    expect(m).toBe(
      [
        "Bonjour, je voudrais commander :",
        "2 x Robe en wax, 12 000 FCFA",
        "1 x Sac en tissu, 4 500 FCFA",
        "Total : 28 500 FCFA",
        "Nom : Awa",
        "Livraison ou retrait : Livraison",
        "Quartier : Akpakpa",
        "Paiement : MTN MoMo",
        "Référence : A7K3",
      ].join("\n"),
    );
  });
  it("gère les prix sur demande et tronque les notes", () => {
    const m = messageCommande({
      lignes: [{ nom: "Gâteau", quantite: 1, prix: null }],
      clientNom: "Koffi",
      note: "x".repeat(1000),
    });
    expect(m).toContain("1 x Gâteau, Prix sur demande");
    expect(m).toContain("Total : à confirmer");
    const note = m.split("\n").find((l) => l.startsWith("Note : "))!;
    expect(note.length).toBeLessThanOrEqual(7 + 300);
    expect(note.endsWith("...")).toBe(true);
  });
  it("n'utilise aucun tiret cadratin", () => {
    const m = messageCommande({ lignes: [{ nom: "A", quantite: 1, prix: 1 }], clientNom: "B" });
    expect(m).not.toMatch(/[\u2013\u2014]/);
  });
});

describe("messageRendezVous", () => {
  it("suit le gabarit de COPY.md", () => {
    expect(
      messageRendezVous({ prestation: "Tresses simples", jour: "2026-12-15", heure: "09:30", clientNom: "Awa", reference: "B8M2" }),
    ).toBe(
      [
        "Bonjour, je voudrais prendre rendez-vous pour : Tresses simples.",
        "Jour souhaité : mardi 15 décembre 2026. Heure souhaitée : 9 h 30.",
        "Nom : Awa",
        "Référence : B8M2",
      ].join("\n"),
    );
  });
  it("formate jours et heures", () => {
    expect(formaterJour("2026-01-01")).toBe("jeudi 1 janvier 2026");
    expect(formaterJour("2026-02-30")).toBe("2026-02-30");
    expect(formaterHeure("14:00")).toBe("14 h");
  });
  it("tronquer", () => {
    expect(tronquer("a\r\n\n\n\nb", 100)).toBe("a\n\nb");
  });
});
