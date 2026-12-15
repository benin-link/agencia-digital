import * as THREE from "three";

/* Textures dessinées en 2D (canvas) : aucune image externe, aucune image générée. Textes d'exemple évidents. */

const PALETTE = { fond: "#9C3D1E", teinte: "#F3DDD2", accent: "#E9A23B" };

function famille(): string {
  if (typeof document === "undefined") return "Georgia, serif";
  const v = getComputedStyle(document.documentElement).getPropertyValue("--font-display").trim();
  return v || "Georgia, serif";
}
function familleTexte(): string {
  if (typeof document === "undefined") return "system-ui, sans-serif";
  const v = getComputedStyle(document.documentElement).getPropertyValue("--font-sans").trim();
  return v || "system-ui, sans-serif";
}

function faire(w: number, h: number, dessin: (c: CanvasRenderingContext2D) => void, srgb = true): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  dessin(ctx);
  const tex = new THREE.CanvasTexture(canvas);
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

function arrondi(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}

/** Motif de vignette produit (losange, arche, triangles, bandes), comme dans les maquettes du site. */
function motif(c: CanvasRenderingContext2D, i: number, x: number, y: number, s: number) {
  const { fond, teinte, accent } = PALETTE;
  c.save();
  c.translate(x, y);
  c.fillStyle = teinte;
  c.fillRect(0, 0, s, s);
  const u = s / 40;
  c.fillStyle = fond;
  c.strokeStyle = fond;
  c.lineWidth = 1.6 * u;
  if (i % 4 === 0) {
    c.beginPath(); c.moveTo(20 * u, 6 * u); c.lineTo(34 * u, 20 * u); c.lineTo(20 * u, 34 * u); c.lineTo(6 * u, 20 * u); c.closePath(); c.stroke();
    c.fillStyle = accent; c.beginPath(); c.moveTo(20 * u, 13 * u); c.lineTo(27 * u, 20 * u); c.lineTo(20 * u, 27 * u); c.lineTo(13 * u, 20 * u); c.closePath(); c.fill();
  } else if (i % 4 === 1) {
    c.beginPath(); c.moveTo(8 * u, 34 * u); c.lineTo(8 * u, 22 * u); c.arc(20 * u, 22 * u, 12 * u, Math.PI, 0); c.lineTo(32 * u, 34 * u); c.closePath(); c.fill();
    c.fillStyle = teinte; c.beginPath(); c.moveTo(14 * u, 34 * u); c.lineTo(14 * u, 23 * u); c.arc(20 * u, 23 * u, 6 * u, Math.PI, 0); c.lineTo(26 * u, 34 * u); c.closePath(); c.fill();
  } else if (i % 4 === 2) {
    c.beginPath(); c.moveTo(6 * u, 32 * u); c.lineTo(14 * u, 18 * u); c.lineTo(22 * u, 32 * u); c.closePath(); c.fill();
    c.fillStyle = accent; c.beginPath(); c.moveTo(18 * u, 32 * u); c.lineTo(26 * u, 14 * u); c.lineTo(34 * u, 32 * u); c.closePath(); c.fill();
  } else {
    c.lineWidth = 3 * u;
    for (const yy of [12, 20, 28]) { c.beginPath(); c.moveTo(4 * u, yy * u); c.lineTo(36 * u, yy * u); c.stroke(); }
    c.fillStyle = accent; c.beginPath(); c.arc(20 * u, 20 * u, 5 * u, 0, Math.PI * 2); c.fill();
  }
  c.restore();
}

/** Écran du téléphone : boutique d'exemple (en-tête, quatre produits, bouton WhatsApp). */
export function textureEcran(): THREE.CanvasTexture {
  const W = 540, H = 1140;
  return faire(W, H, (c) => {
    arrondi(c, 0, 0, W, H, 64); c.clip();
    c.fillStyle = "#FCF9F1"; c.fillRect(0, 0, W, H);
    c.fillStyle = PALETTE.fond; c.fillRect(0, 0, W, 250);
    c.fillStyle = "#FCF9F1"; c.font = `700 46px ${famille()}`; c.fillText("Boutique d'exemple", 36, 150);
    c.font = `500 25px ${familleTexte()}`; c.globalAlpha = 0.92; c.fillText("Commandez en un message,", 36, 192); c.fillText("payez par mobile money.", 36, 224); c.globalAlpha = 1;
    // pastille « Exemple »
    c.fillStyle = "#FCF9F1"; arrondi(c, 392, 108, 112, 36, 6); c.fill(); c.fillStyle = "#15190F"; c.font = `700 20px ${familleTexte()}`; c.fillText("EXEMPLE", 408, 133);
    const noms = ["Robe en wax", "Sac tissé", "Sandales", "Foulard"];
    for (let i = 0; i < 4; i++) {
      const x = 30 + (i % 2) * 250, y = 290 + Math.floor(i / 2) * 330;
      c.fillStyle = "#FCF9F1"; arrondi(c, x, y, 230, 300, 14); c.fill(); c.strokeStyle = "#D8CCAE"; c.lineWidth = 2; c.stroke();
      c.save(); arrondi(c, x + 12, y + 12, 206, 206, 10); c.clip(); motif(c, i, x + 12, y + 12, 206); c.restore();
      c.fillStyle = "#15190F"; c.font = `700 24px ${familleTexte()}`; c.fillText(noms[i], x + 14, y + 252);
      c.fillStyle = "#4A4F40"; c.font = `500 20px ${familleTexte()}`; c.fillText("X XXX FCFA", x + 14, y + 282);
    }
    c.fillStyle = "#0E4430"; arrondi(c, 30, 976, 480, 96, 14); c.fill();
    c.fillStyle = "#FCF9F1"; c.font = `700 30px ${familleTexte()}`; c.textAlign = "center"; c.fillText("Commander sur WhatsApp", 270, 1036); c.textAlign = "left";
  });
}

export function textureProduit(i: number): THREE.CanvasTexture {
  const S = 512;
  return faire(S, S, (c) => {
    c.fillStyle = "#FCF9F1"; c.fillRect(0, 0, S, S);
    c.save(); arrondi(c, 28, 28, S - 56, 330, 18); c.clip(); motif(c, i, 28, 28, S - 56); c.restore();
    const noms = ["Robe en wax", "Sac tissé", "Sandales", "Foulard"];
    c.fillStyle = "#15190F"; c.font = `700 46px ${famille()}`; c.fillText(noms[i], 36, 430);
    c.fillStyle = "#0F7A36"; c.font = `600 32px ${familleTexte()}`; c.fillText("X XXX FCFA", 36, 480);
  });
}

export function textureBulle(): THREE.CanvasTexture {
  const W = 640, H = 300;
  return faire(W, H, (c) => {
    c.fillStyle = "#D9FDD3"; c.fillRect(0, 0, W, H);
    c.fillStyle = "#075E54"; c.font = `700 30px ${familleTexte()}`; c.fillText("WhatsApp", 36, 58);
    c.fillStyle = "#15190F"; c.font = `500 36px ${familleTexte()}`;
    c.fillText("Bonjour, je voudrais commander :", 36, 118);
    c.fillText("1 x Robe en wax", 36, 170);
    c.fillText("Total : X XXX FCFA", 36, 222);
    c.fillStyle = "#4A4F40"; c.font = `500 24px ${familleTexte()}`; c.fillText("Message d'exemple", 36, 270);
  });
}

export function textureBadge(): THREE.CanvasTexture {
  const W = 512, H = 200;
  return faire(W, H, (c) => {
    c.fillStyle = "#1DB954"; c.fillRect(0, 0, W, H);
    c.fillStyle = "#15190F"; c.font = `800 84px ${famille()}`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("En ligne", W / 2, H / 2 + 4);
  });
}

/** Étiquette de texte (mot ou courte phrase), pour les scènes des sections. */
export function textureMot(label: string, fond = "#FCF9F1", encre = "#15190F", taille = 64): THREE.CanvasTexture {
  const W = 512, H = 256;
  return faire(W, H, (c) => {
    c.fillStyle = fond; c.fillRect(0, 0, W, H);
    c.fillStyle = encre; c.textAlign = "center"; c.textBaseline = "middle";
    let t = taille;
    c.font = `700 ${t}px ${famille()}`;
    while (c.measureText(label).width > W - 48 && t > 20) { t -= 4; c.font = `700 ${t}px ${famille()}`; }
    c.fillText(label, W / 2, H / 2 + 4);
  });
}

const FONDS_MODELE = ["#9C3D1E", "#0E4430", "#1F3B5B", "#B8741A"];
/** Vignette de modèle : motif géométrique sur la teinte du métier, nom dessous. */
export function textureModele(i: number, label: string): THREE.CanvasTexture {
  const S = 512;
  return faire(S, S, (c) => {
    c.fillStyle = "#FCF9F1"; c.fillRect(0, 0, S, S);
    const fond = FONDS_MODELE[i % 4];
    c.save(); arrondi(c, 28, 28, S - 56, 330, 18); c.clip();
    c.fillStyle = fond; c.globalAlpha = 0.16; c.fillRect(28, 28, S - 56, 330); c.globalAlpha = 1;
    c.restore();
    c.save(); c.translate(0, 0); c.beginPath(); c.rect(28, 28, S - 56, 330); c.clip();
    c.strokeStyle = fond; c.fillStyle = fond; c.lineWidth = 10;
    const cx = S / 2, cy = 193;
    if (i % 4 === 0) { c.beginPath(); c.moveTo(cx, cy - 110); c.lineTo(cx + 110, cy); c.lineTo(cx, cy + 110); c.lineTo(cx - 110, cy); c.closePath(); c.stroke(); c.fillStyle = "#E9A23B"; c.beginPath(); c.moveTo(cx, cy - 50); c.lineTo(cx + 50, cy); c.lineTo(cx, cy + 50); c.lineTo(cx - 50, cy); c.closePath(); c.fill(); }
    else if (i % 4 === 1) { c.beginPath(); c.arc(cx, cy, 100, Math.PI, 0); c.lineTo(cx + 100, cy + 100); c.lineTo(cx - 100, cy + 100); c.closePath(); c.fill(); c.fillStyle = "#FCF9F1"; c.beginPath(); c.arc(cx, cy + 10, 46, Math.PI, 0); c.lineTo(cx + 46, cy + 100); c.lineTo(cx - 46, cy + 100); c.closePath(); c.fill(); }
    else if (i % 4 === 2) { c.beginPath(); c.moveTo(cx - 130, cy + 100); c.lineTo(cx - 50, cy - 70); c.lineTo(cx + 30, cy + 100); c.closePath(); c.fill(); c.fillStyle = "#E9A23B"; c.beginPath(); c.moveTo(cx - 20, cy + 100); c.lineTo(cx + 60, cy - 100); c.lineTo(cx + 140, cy + 100); c.closePath(); c.fill(); }
    else { for (const dy of [-70, 0, 70]) { c.beginPath(); c.moveTo(cx - 130, cy + dy); c.lineTo(cx + 130, cy + dy); c.lineWidth = 18; c.stroke(); } c.fillStyle = "#E9A23B"; c.beginPath(); c.arc(cx, cy, 34, 0, Math.PI * 2); c.fill(); }
    c.restore();
    c.fillStyle = "#15190F"; c.textAlign = "left"; c.textBaseline = "alphabetic";
    let t = 44; c.font = `700 ${t}px ${famille()}`;
    while (c.measureText(label).width > S - 72 && t > 22) { t -= 2; c.font = `700 ${t}px ${famille()}`; }
    c.fillText(label, 36, 440);
    c.fillStyle = "#0F7A36"; c.font = `600 28px ${familleTexte()}`; c.fillText("Modèle", 36, 486);
  });
}
