import { describe, expect, it, beforeEach } from "vitest";
import { limiter, reinitialiserLimitation, ipDepuisEntetes } from "@/lib/limitation-debit";

describe("limiter", () => {
  beforeEach(() => reinitialiserLimitation());
  it("bloque au-delà du maximum puis libère après la fenêtre", () => {
    const t = 1_000_000;
    expect(limiter("k", 2, 1000, t).autorise).toBe(true);
    expect(limiter("k", 2, 1000, t + 1).autorise).toBe(true);
    const r = limiter("k", 2, 1000, t + 2);
    expect(r.autorise).toBe(false);
    expect(r.reessayerDansMs).toBe(998);
    expect(limiter("k", 2, 1000, t + 1001).autorise).toBe(true);
    expect(limiter("autre", 2, 1000, t + 2).autorise).toBe(true);
  });
  it("lit l'IP", () => {
    expect(ipDepuisEntetes(new Headers({ "x-forwarded-for": "1.2.3.4, 5.6.7.8" }))).toBe("1.2.3.4");
    expect(ipDepuisEntetes(new Headers())).toBe("inconnue");
  });
});
