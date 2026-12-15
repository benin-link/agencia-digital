import { describe, expect, it } from "vitest";
import { contraste, CREME, ENCRE, texteSur } from "@/lib/couleur";

describe("contraste et texte lisible", () => {
  it("calcule le ratio WCAG des couleurs de la marque", () => {
    expect(contraste("#15190F", "#F6F0E2")).toBeCloseTo(15.69, 1);
    expect(contraste("#0F7A36", "#F6F0E2")).toBeCloseTo(4.79, 1);
  });

  it("choisit la crème sur un fond sombre et l'encre sur un fond clair", () => {
    expect(texteSur("#0E4430")).toBe(CREME);
    expect(texteSur("#9C3D1E")).toBe(CREME);
    expect(texteSur("#F7E26B")).toBe(ENCRE);
    expect(texteSur("#fff")).toBe(ENCRE);
  });

  it("garde un contraste d'au moins 4,5 avec le texte choisi pour des fonds variés", () => {
    for (const fond of ["#1DB954", "#E9A23B", "#9E4458", "#1F3B5B", "#808080", "#B0B0B0"]) {
      expect(contraste(texteSur(fond), fond) ?? 0).toBeGreaterThanOrEqual(4.5);
    }
  });

  it("retombe sur la crème pour une couleur invalide", () => {
    expect(texteSur("rouge")).toBe(CREME);
  });
});
