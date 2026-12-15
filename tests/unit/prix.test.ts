import { describe, expect, it } from "vitest";
import { formaterFCFA, calculerTotal, lirePrixSaisi, libellePrix, grouperMilliers } from "@/lib/prix";

describe("formaterFCFA", () => {
  it("groupe les milliers", () => {
    expect(formaterFCFA(12000, { texteSimple: true })).toBe("12 000 FCFA");
    expect(formaterFCFA(1500000, { texteSimple: true })).toBe("1 500 000 FCFA");
    expect(formaterFCFA(0, { texteSimple: true })).toBe("0 FCFA");
    expect(formaterFCFA(950, { texteSimple: true })).toBe("950 FCFA");
    expect(grouperMilliers(-12000)).toBe("-12 000");
  });
  it("utilise des espaces insécables par défaut", () => {
    expect(formaterFCFA(12000)).toBe("12 000 FCFA");
  });
  it("affiche prix sur demande", () => {
    expect(libellePrix(null)).toBe("Prix sur demande");
  });
});

describe("calculerTotal", () => {
  it("additionne prix x quantité", () => {
    expect(calculerTotal([{ prix: 8000, quantite: 2 }, { prix: 4500, quantite: 1 }])).toEqual({ total: 20500, prixSurDemande: false });
  });
  it("renvoie null si un prix est sur demande", () => {
    expect(calculerTotal([{ prix: 8000, quantite: 2 }, { prix: null, quantite: 1 }])).toEqual({ total: null, prixSurDemande: true });
  });
});

describe("lirePrixSaisi", () => {
  it("lit les saisies courantes", () => {
    expect(lirePrixSaisi("12000")).toEqual({ ok: true, prix: 12000 });
    expect(lirePrixSaisi("12 000")).toEqual({ ok: true, prix: 12000 });
    expect(lirePrixSaisi("12.000 FCFA")).toEqual({ ok: true, prix: 12000 });
    expect(lirePrixSaisi("")).toEqual({ ok: true, prix: null });
  });
  it("refuse le reste", () => {
    expect(lirePrixSaisi("12,5").ok).toBe(false);
    expect(lirePrixSaisi("-5").ok).toBe(false);
    expect(lirePrixSaisi("douze").ok).toBe(false);
    expect(lirePrixSaisi("999999999999").ok).toBe(false);
  });
});
