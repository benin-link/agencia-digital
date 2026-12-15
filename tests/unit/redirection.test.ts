import { describe, expect, it } from "vitest";
import { cheminSuivantSur } from "@/lib/supabase/config";

describe("cheminSuivantSur (redirection après connexion)", () => {
  it("garde un chemin interne", () => {
    expect(cheminSuivantSur("/vendeur/catalogue")).toBe("/vendeur/catalogue");
    expect(cheminSuivantSur("/vendeur/catalogue?page=2")).toBe("/vendeur/catalogue?page=2");
  });

  it("refuse les URL externes et les formes détournées", () => {
    for (const s of [
      "https://exemple.com",
      "//exemple.com",
      "/\\exemple.com",
      "/\t/exemple.com",
      "/\n/exemple.com",
      "/\r/exemple.com",
      "javascript:alert(1)",
      "vendeur",
      "",
      null,
      undefined,
      "/" + "a".repeat(300),
    ]) {
      expect(cheminSuivantSur(s)).toBe("/vendeur");
    }
  });
});
