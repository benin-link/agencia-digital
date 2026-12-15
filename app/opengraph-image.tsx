import { ImageResponse } from "next/og";
import { SITE } from "@/lib/config/marque";

export const alt = SITE.nom;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Image de partage : texte sur vert encre, aucune photo ni logo inventé. */
export default function ImagePartage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0A2F21",
          color: "#F6F0E2",
          padding: 80,
        }}
      >
        <div style={{ fontSize: 40, color: "#1DB954", fontWeight: 700 }}>{SITE.nom}</div>
        <div style={{ fontSize: 76, lineHeight: 1.05, fontWeight: 700, maxWidth: 980 }}>
          Votre boutique en ligne, avec commande par WhatsApp.
        </div>
        <div style={{ fontSize: 32, color: "#B9B39C" }}>{`${SITE.ville}, ${SITE.pays}`}</div>
      </div>
    ),
    size,
  );
}
