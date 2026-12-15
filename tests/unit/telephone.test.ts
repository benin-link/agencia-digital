import { describe, expect, it } from "vitest";
import { normaliserTelephone, formaterTelephone, estTelephoneValide, messageErreurTelephone } from "@/lib/telephone";

describe("normaliserTelephone", () => {
  it("accepte le format béninois à 10 chiffres", () => {
    expect(normaliserTelephone("01 97 00 00 00")).toEqual({ ok: true, numero: "2290197000000" });
    expect(normaliserTelephone("0197000000")).toEqual({ ok: true, numero: "2290197000000" });
  });
  it("accepte l'indicatif sous ses formes", () => {
    for (const s of ["+229 01 97 00 00 00", "00229 0197000000", "2290197000000", "+229-01.97.00.00.00", "(+229) 01 97 00 00 00"]) {
      expect(normaliserTelephone(s)).toEqual({ ok: true, numero: "2290197000000" });
    }
  });
  it("propose la conversion des anciens numéros à 8 chiffres", () => {
    expect(normaliserTelephone("97 00 00 00")).toEqual({ ok: false, raison: "ancien_format", suggestion: "2290197000000" });
    expect(normaliserTelephone("+229 97000000")).toEqual({ ok: false, raison: "ancien_format", suggestion: "2290197000000" });
    const r = normaliserTelephone("97000000");
    expect(messageErreurTelephone(r)).toContain("+229 01 97 00 00 00");
  });
  it("refuse les numéros incorrects", () => {
    expect(normaliserTelephone("")).toEqual({ ok: false, raison: "vide" });
    expect(normaliserTelephone("abc")).toEqual({ ok: false, raison: "invalide" });
    expect(normaliserTelephone("0297000000")).toEqual({ ok: false, raison: "invalide" });
    expect(normaliserTelephone("019700000")).toEqual({ ok: false, raison: "invalide" });
    expect(normaliserTelephone("22900000000")).toMatchObject({ ok: false });
    expect(estTelephoneValide("1234")).toBe(false);
  });
  it("accepte un numéro étranger écrit avec + ou 00", () => {
    expect(normaliserTelephone("+33 6 12 34 56 78")).toEqual({ ok: true, numero: "33612345678" });
    expect(normaliserTelephone("0033612345678")).toEqual({ ok: true, numero: "33612345678" });
    expect(normaliserTelephone("+1234")).toMatchObject({ ok: false });
  });
});

describe("formaterTelephone", () => {
  it("met en forme un numéro béninois", () => {
    expect(formaterTelephone("2290197000000")).toBe("+229 01 97 00 00 00");
    expect(formaterTelephone("33612345678")).toBe("+33612345678");
    expect(formaterTelephone(null)).toBe("");
  });
});
