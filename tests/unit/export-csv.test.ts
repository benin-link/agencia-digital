import { describe, expect, it } from "vitest";
import { versCSV, echapperCellule, dedupliquerClients, nomFichierCSV, BOM } from "@/lib/export-csv";

describe("versCSV", () => {
  it("produit un CSV point-virgule, CRLF, avec BOM", () => {
    const csv = versCSV(
      [
        { entete: "Nom", valeur: (l: { nom: string; prix: number | null }) => l.nom },
        { entete: "Prix", valeur: (l) => l.prix },
      ],
      [
        { nom: "Robe; wax", prix: 12000 },
        { nom: 'Dit "beau"', prix: null },
        { nom: "Ligne\nsuite", prix: 0 },
      ],
    );
    expect(csv.startsWith(BOM)).toBe(true);
    expect(csv.slice(1)).toBe('Nom;Prix\r\n"Robe; wax";12000\r\n"Dit ""beau""";\r\n"Ligne\nsuite";0\r\n');
  });
  it("neutralise les formules", () => {
    expect(echapperCellule("=SOMME(A1)")).toBe("'=SOMME(A1)");
    expect(echapperCellule("+229")).toBe("'+229");
    expect(echapperCellule("@x")).toBe("'@x");
    expect(echapperCellule(-5)).toBe("-5");
    expect(echapperCellule(true)).toBe("oui");
    expect(echapperCellule("Éléonore")).toBe("Éléonore");
  });
  it("sans BOM si demandé", () => {
    expect(versCSV([{ entete: "a", valeur: () => 1 }], [], { bom: false })).toBe("a\r\n");
  });
});

describe("dedupliquerClients", () => {
  it("regroupe par téléphone puis par nom", () => {
    const r = dedupliquerClients([
      { client_nom: "Awa", client_telephone: "2290197000000", client_quartier: "Akpakpa", created_at: "2026-12-01T10:00:00Z" },
      { client_nom: "Awa K.", client_telephone: "2290197000000", client_quartier: null, created_at: "2026-12-03T10:00:00Z" },
      { client_nom: "koffi ", client_telephone: null, client_quartier: null, created_at: "2026-12-02T10:00:00Z" },
      { client_nom: "Koffi", client_telephone: null, client_quartier: "Cadjehoun", created_at: "2026-12-04T10:00:00Z" },
    ]);
    expect(r).toHaveLength(2);
    expect(r[0]).toMatchObject({ nom: "Koffi", nombre_commandes: 2, quartier: "Cadjehoun" });
    expect(r[1]).toMatchObject({ nom: "Awa K.", telephone: "2290197000000", nombre_commandes: 2, quartier: "Akpakpa" });
  });
});

describe("nomFichierCSV", () => {
  it("nettoie le nom", () => {
    expect(nomFichierCSV("Chez Awa!", "produits", new Date("2026-12-11T08:00:00Z"))).toBe("chez-awa-produits-2026-12-11.csv");
  });
});
