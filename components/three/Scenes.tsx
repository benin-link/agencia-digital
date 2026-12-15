"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, RoundedBox } from "@react-three/drei";
import { Studio } from "./HeroScene";
import { textureBadge, textureEcran, textureModele, textureMot } from "./textures";
import { clamp, easeInOut, lerp } from "./timeline";

/**
 * Films des sections de l'accueil : une scène 3D par section, en boucle, montée seulement quand la section est à l'écran.
 * Toutes les animations sont des fonctions du temps (périodiques), sans état. Textes : courts, ceux de la section.
 */

export type NomScene = "paiements" | "toutEnUn" | "avantApres" | "etapes" | "voies" | "modeles" | "tarifs";

type Groupes = { current: (THREE.Group | null)[] };
const reg = (arr: Groupes, i: number) => (g: THREE.Group | null) => {
  arr.current[i] = g;
};
const frac = (x: number) => x - Math.floor(x);
const lisse = (x: number) => easeInOut(clamp(x));
/** Pseudo-aléatoire stable (pas de Math.random dans le rendu). */
const alea = (i: number, k: number) => frac(Math.sin(i * 127.1 + k * 311.7) * 43758.5453);

function Carte({ tex, w = 0.9, h = 0.9, fond = "#FCF9F1" }: { tex: THREE.Texture; w?: number; h?: number; fond?: string }) {
  return (
    <group>
      <RoundedBox args={[w, h, 0.05]} radius={0.04} smoothness={3}>
        <meshStandardMaterial color={fond} roughness={0.5} />
      </RoundedBox>
      <mesh position={[0, 0, 0.0265]}>
        <planeGeometry args={[w - 0.08, h - 0.08]} />
        <meshStandardMaterial map={tex} roughness={0.55} />
      </mesh>
    </group>
  );
}

function Telephone({ tex, echelle = 1 }: { tex: THREE.Texture; echelle?: number }) {
  return (
    <group scale={echelle}>
      <RoundedBox args={[1.2, 2.4, 0.14]} radius={0.15} smoothness={4}>
        <meshPhysicalMaterial color="#15190F" metalness={0.75} roughness={0.28} clearcoat={0.6} clearcoatRoughness={0.25} />
      </RoundedBox>
      <mesh position={[0, 0, 0.0715]}>
        <planeGeometry args={[1.06, 2.24]} />
        <meshStandardMaterial map={tex} emissiveMap={tex} emissive="#ffffff" emissiveIntensity={0.85} color="#000000" transparent toneMapped={false} />
      </mesh>
    </group>
  );
}

/* ---------- Moyens de paiement : des pièces partent d'un téléphone vers la boutique, un colis arrive, une pile de pièces. ---------- */
function Paiements() {
  const ecran = useMemo(() => textureEcran(), []);
  const pieces = useRef<(THREE.Group | null)[]>([]);
  const colis = useRef<THREE.Group>(null);
  const pile = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    pieces.current.forEach((g, i) => {
      if (!g) return;
      const p = frac(t * 0.22 + i / 7);
      g.position.set(lerp(-2.5, -0.3, p), 0.1 + Math.sin(p * Math.PI) * 1.3, 0.2);
      g.rotation.set(Math.PI / 2 + p * 6, 0, p * 4);
      g.scale.setScalar(Math.sin(p * Math.PI) * 1.1 + 0.05);
    });
    if (colis.current) {
      const q = frac(t * 0.12);
      colis.current.position.set(lerp(4.2, 1.0, lisse(q * 1.15)), -0.55 + Math.sin(t * 2) * 0.02, 0.3);
      colis.current.scale.setScalar(clamp(Math.min(q * 8, (1 - q) * 8)));
      colis.current.rotation.y = -0.4 + Math.sin(t * 0.6) * 0.1;
    }
    if (pile.current) pile.current.position.y = -1.18 + Math.max(0, Math.sin(t * 1.4)) * 0.05;
  });
  return (
    <>
      <group position={[-3.1, -0.1, 0]} rotation={[0, 0.5, 0]}><Telephone tex={ecran} echelle={0.8} /></group>
      <RoundedBox args={[1.6, 1.1, 1.1]} radius={0.08} smoothness={3} position={[0, -0.65, 0]}>
        <meshPhysicalMaterial color="#0E4430" roughness={0.4} clearcoat={0.5} />
      </RoundedBox>
      <RoundedBox args={[1.7, 0.18, 1.2]} radius={0.05} smoothness={3} position={[0, -0.02, 0]}>
        <meshStandardMaterial color="#1DB954" roughness={0.4} />
      </RoundedBox>
      {Array.from({ length: 7 }, (_, i) => (
        <group key={i} ref={reg(pieces, i)}>
          <mesh><cylinderGeometry args={[0.2, 0.2, 0.05, 28]} /><meshStandardMaterial color="#E9A23B" metalness={0.8} roughness={0.28} /></mesh>
        </group>
      ))}
      <group ref={colis}>
        <RoundedBox args={[1, 0.8, 0.8]} radius={0.05} smoothness={3}><meshStandardMaterial color="#B8741A" roughness={0.6} /></RoundedBox>
        <mesh position={[0, 0, 0.405]}><planeGeometry args={[1, 0.14]} /><meshStandardMaterial color="#FCF9F1" /></mesh>
      </group>
      <group ref={pile} position={[2.3, -1.18, 0.9]}>
        {[0, 1, 2, 3, 4].map((k) => (
          <mesh key={k} position={[0, k * 0.07, 0]}><cylinderGeometry args={[0.28, 0.28, 0.06, 28]} /><meshStandardMaterial color="#E9A23B" metalness={0.8} roughness={0.3} /></mesh>
        ))}
      </group>
    </>
  );
}

/* ---------- Tout en un : huit étiquettes tournent autour d'un téléphone. ---------- */
function ToutEnUn({ mots }: { mots: string[] }) {
  const ecran = useMemo(() => textureEcran(), []);
  const tex = useMemo(() => mots.slice(0, 8).map((m, i) => textureMot(m, ["#FCF9F1", "#DDEBDF", "#F3DDD2", "#F6E7C6"][i % 4])), [mots]);
  const tuiles = useRef<(THREE.Group | null)[]>([]);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    tuiles.current.forEach((g, i) => {
      if (!g) return;
      const a = (i / tex.length) * Math.PI * 2 + t * 0.22;
      const z = Math.sin(a) * 1.7;
      g.position.set(Math.cos(a) * 3.6, Math.sin(a * 2 + t * 0.4) * 0.22, z);
      g.scale.setScalar(0.8 + ((z + 1.7) / 3.4) * 0.35);
      g.rotation.y = -Math.cos(a) * 0.35;
    });
  });
  return (
    <>
      <group rotation={[0, -0.25, 0]}><Telephone tex={ecran} echelle={0.9} /></group>
      {tex.map((tx, i) => (
        <group key={i} ref={reg(tuiles, i)}><Carte tex={tx} w={1.5} h={0.75} /></group>
      ))}
    </>
  );
}

/* ---------- Avant / après : des notes éparpillées s'alignent en grille de commandes, puis se dispersent de nouveau. ---------- */
function AvantApres() {
  const tex = useMemo(() => [textureMot("C'est combien ?", "#F6E7C6"), textureMot("Commande", "#FCF9F1")], []);
  const ok = useMemo(() => textureBadge(), []);
  const notes = useRef<(THREE.Group | null)[]>([]);
  const badge = useRef<THREE.Group>(null);
  const N = 12;
  useFrame(({ clock }) => {
    const c = clock.elapsedTime % 14;
    const w = lisse((c - 3.5) / 2.5) * (1 - lisse((c - 10.5) / 2.5));
    notes.current.forEach((g, i) => {
      if (!g) return;
      const dx = Math.sin(clock.elapsedTime * 0.5 + i) * 0.12;
      const dy = Math.cos(clock.elapsedTime * 0.45 + i * 2) * 0.1;
      const cx = (alea(i, 1) - 0.5) * 8 + dx, cy = (alea(i, 2) - 0.5) * 3.4 + dy, cz = (alea(i, 3) - 0.5) * 2;
      const gx = ((i % 4) - 1.5) * 1.35, gy = (1 - Math.floor(i / 4)) * 0.95;
      g.position.set(lerp(cx, gx, w), lerp(cy, gy, w), lerp(cz, 0, w));
      g.rotation.set(lerp((alea(i, 4) - 0.5) * 1.2, 0, w), lerp((alea(i, 5) - 0.5) * 1.2, 0, w), lerp((alea(i, 6) - 0.5) * 1.4, 0, w));
      g.scale.setScalar(0.85);
      const m = g.children[1] as THREE.Mesh;
      (m.material as THREE.MeshStandardMaterial).map = w > 0.5 ? tex[1] : tex[0];
    });
    if (badge.current) { badge.current.scale.setScalar(w * 1.1); badge.current.position.set(0, 1.95, 0.3); badge.current.visible = w > 0.02; }
  });
  return (
    <>
      {Array.from({ length: N }, (_, i) => (
        <group key={i} ref={reg(notes, i)}>
          <RoundedBox args={[1.2, 0.75, 0.04]} radius={0.03} smoothness={3}><meshStandardMaterial color="#FCF9F1" roughness={0.6} /></RoundedBox>
          <mesh position={[0, 0, 0.0215]}><planeGeometry args={[1.12, 0.67]} /><meshStandardMaterial map={tex[0]} roughness={0.6} /></mesh>
        </group>
      ))}
      <group ref={badge}>
        <RoundedBox args={[1.5, 0.5, 0.07]} radius={0.06} smoothness={3}><meshStandardMaterial color="#1DB954" roughness={0.35} /></RoundedBox>
        <mesh position={[0, 0, 0.0365]}><planeGeometry args={[1.4, 0.44]} /><meshStandardMaterial map={ok} roughness={0.4} /></mesh>
      </group>
    </>
  );
}

/* ---------- Quatre étapes : une balle monte les marches, chaque marche s'allume à son passage. ---------- */
function Etapes({ mots }: { mots: string[] }) {
  const tex = useMemo(() => [0, 1, 2, 3].map((i) => textureMot(`${i + 1}. ${(mots[i] ?? "").replace(/\.$/, "")}`, "#FCF9F1")), [mots]);
  const balle = useRef<THREE.Group>(null);
  const mats = useRef<(THREE.MeshStandardMaterial | null)[]>([]);
  useFrame(({ clock }) => {
    const c = (clock.elapsedTime * 0.45) % 5;
    const k = Math.min(3, Math.floor(c));
    const p = c < 4 ? frac(c) : 1;
    const top = (i: number) => 0.45 * (i + 1) - 1.1;
    const x = (i: number) => (i - 1.5) * 1.9;
    if (balle.current) {
      const a = Math.min(k, 3), b = Math.min(k + 1, 3);
      const hop = c < 3 ? Math.sin(p * Math.PI) * 0.7 : 0;
      balle.current.position.set(lerp(x(a), x(b), c < 3 ? lisse(p) : 0), lerp(top(a), top(b), c < 3 ? lisse(p) : 0) + 0.32 + hop, 0.1);
      balle.current.scale.setScalar(c > 4.5 ? Math.max(0, (5 - c) * 2) : 1);
    }
    mats.current.forEach((m, i) => { if (m) m.emissiveIntensity = c >= i && c < 4.6 ? 0.5 : 0; });
  });
  return (
    <>
      {tex.map((tx, i) => (
        <group key={i} position={[(i - 1.5) * 1.9, 0.45 * (i + 1) / 2 - 1.1 - 0.225 * 0, 0]}>
          <RoundedBox args={[1.7, 0.45 * (i + 1), 1.1]} radius={0.05} smoothness={3}>
            <meshStandardMaterial ref={(m) => void (mats.current[i] = m)} color="#CFE3D3" emissive="#1DB954" emissiveIntensity={0} roughness={0.5} />
          </RoundedBox>
          <mesh position={[0, -0.45 * (i + 1) / 2 + 0.28, 0.552]}>
            <planeGeometry args={[1.56, 0.42]} /><meshStandardMaterial map={tx} roughness={0.6} />
          </mesh>
        </group>
      ))}
      <group ref={balle}><mesh><sphereGeometry args={[0.28, 32, 32]} /><meshPhysicalMaterial color="#9C3D1E" roughness={0.3} clearcoat={0.8} /></mesh></group>
    </>
  );
}

/* ---------- Deux voies : à gauche, des blocs se posent d'eux-mêmes ; à droite, un colis de l'agence livre les blocs. ---------- */
function Voies() {
  const ecran = useMemo(() => textureEcran(), []);
  const etiquettes = useMemo(() => [textureMot("Je crée moi-même", "#DDEBDF"), textureMot("L'agence le fait", "#F6E7C6")], []);
  const gauche = useRef<(THREE.Group | null)[]>([]);
  const droite = useRef<(THREE.Group | null)[]>([]);
  const cadeau = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    gauche.current.forEach((g, i) => {
      if (!g) return;
      const p = frac(t * 0.16 + i / 4);
      const fin = new THREE.Vector3(-2.2 + (i % 2) * 0.5 - 0.25, 0.55 - Math.floor(i / 2) * 0.6, 0.4);
      g.position.set(lerp(-5 + i, fin.x, lisse(p * 1.3)), lerp(2.6 - i * 0.2, fin.y, lisse(p * 1.3)), lerp(1.5, fin.z, lisse(p * 1.3)));
      g.rotation.set(lerp(1.4, 0, lisse(p * 1.3)), lerp(1.2, 0, lisse(p * 1.3)), 0);
      g.scale.setScalar(Math.min(p * 10, 1) * (p > 0.92 ? (1 - p) * 12 : 1));
    });
    if (cadeau.current) { cadeau.current.position.y = 2.35 + Math.sin(t * 1.3) * 0.12; cadeau.current.rotation.y = Math.sin(t * 0.7) * 0.3; }
    droite.current.forEach((g, i) => {
      if (!g) return;
      const p = frac(t * 0.16 + i / 4);
      const fy = 0.55 - Math.floor(i / 2) * 0.6, fx = 2.2 + (i % 2) * 0.5 - 0.25;
      g.position.set(lerp(2.3, fx, lisse(p * 1.3)), lerp(2.3, fy, lisse(p * 1.3)), lerp(0.2, 0.4, lisse(p * 1.3)));
      g.scale.setScalar(Math.min(p * 10, 1) * (p > 0.92 ? (1 - p) * 12 : 1));
    });
  });
  return (
    <>
      <group position={[-2.2, -0.2, 0]} rotation={[0, 0.2, 0]}><Telephone tex={ecran} echelle={0.85} /></group>
      <group position={[2.2, -0.2, 0]} rotation={[0, -0.2, 0]}><Telephone tex={ecran} echelle={0.85} /></group>
      {[0, 1, 2, 3].map((i) => (
        <group key={`g${i}`} ref={reg(gauche, i)}>
          <RoundedBox args={[0.4, 0.4, 0.12]} radius={0.04} smoothness={3}><meshStandardMaterial color={["#9C3D1E", "#E9A23B", "#0E4430", "#1F3B5B"][i]} roughness={0.45} /></RoundedBox>
        </group>
      ))}
      <group ref={cadeau} position={[2.3, 2.35, 0.2]}>
        <RoundedBox args={[0.9, 0.7, 0.7]} radius={0.05} smoothness={3}><meshStandardMaterial color="#B8741A" roughness={0.55} /></RoundedBox>
        <mesh position={[0, 0, 0.355]}><planeGeometry args={[0.9, 0.12]} /><meshStandardMaterial color="#1DB954" /></mesh>
      </group>
      {[0, 1, 2, 3].map((i) => (
        <group key={`d${i}`} ref={reg(droite, i)}>
          <RoundedBox args={[0.4, 0.4, 0.12]} radius={0.04} smoothness={3}><meshStandardMaterial color={["#1DB954", "#9C3D1E", "#E9A23B", "#0E4430"][i]} roughness={0.45} /></RoundedBox>
        </group>
      ))}
      <group position={[-2.2, -1.55, 0.6]}><Carte tex={etiquettes[0]} w={2} h={0.7} /></group>
      <group position={[2.2, -1.55, 0.6]}><Carte tex={etiquettes[1]} w={2} h={0.7} /></group>
    </>
  );
}

/* ---------- Modèles : un carrousel de huit modèles tourne, le modèle de face est le plus grand. ---------- */
function Modeles({ noms }: { noms: string[] }) {
  const tex = useMemo(() => noms.slice(0, 8).map((n, i) => textureModele(i, n)), [noms]);
  const cartes = useRef<(THREE.Group | null)[]>([]);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime * 0.28;
    cartes.current.forEach((g, i) => {
      if (!g) return;
      const a = (i / tex.length) * Math.PI * 2 + t;
      const z = Math.cos(a) * 3.2;
      g.position.set(Math.sin(a) * 4.4, Math.sin(t * 2 + i) * 0.06, z - 1.5);
      g.rotation.y = Math.sin(a) * 0.55;
      g.scale.setScalar(0.65 + ((z + 3.2) / 6.4) * 0.55);
    });
  });
  return (
    <>
      {tex.map((tx, i) => (
        <group key={i} ref={reg(cartes, i)}><Carte tex={tx} w={1.5} h={1.5} /></group>
      ))}
    </>
  );
}

/* ---------- Tarifs : trois piliers de hauteur croissante, une pièce tourne au-dessus (aucun prix affiché). ---------- */
function Tarifs() {
  const tex = useMemo(() => [textureMot("Je crée", "#DDEBDF"), textureMot("On le crée", "#F6E7C6"), textureMot("Sur devis", "#F3DDD2")], []);
  const piliers = useRef<(THREE.Group | null)[]>([]);
  const pieces = useRef<(THREE.Group | null)[]>([]);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    piliers.current.forEach((g, i) => {
      if (!g) return;
      const h = 0.9 + i * 0.7 + Math.sin(t * 0.6 + i * 1.2) * 0.12;
      g.scale.y = h;
      g.position.y = -1.3 + h / 2;
      const p = pieces.current[i];
      if (p) { p.position.y = -1.3 + h + 0.55 + Math.sin(t * 1.2 + i) * 0.1; p.rotation.y = t * 1.1 + i; }
    });
  });
  return (
    <>
      {[0, 1, 2].map((i) => (
        <group key={i} position={[(i - 1) * 2.6, 0, 0]}>
          <group ref={reg(piliers, i)}>
            <RoundedBox args={[1.9, 1, 1.2]} radius={0.06} smoothness={3}><meshPhysicalMaterial color={["#0E4430", "#1DB954", "#B8741A"][i]} roughness={0.4} clearcoat={0.4} /></RoundedBox>
          </group>
          <group position={[0, -0.9, 0.62]}><Carte tex={tex[i]} w={1.7} h={0.8} /></group>
          <group ref={reg(pieces, i)}><mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.3, 0.3, 0.07, 32]} /><meshStandardMaterial color="#E9A23B" metalness={0.8} roughness={0.28} /></mesh></group>
        </group>
      ))}
    </>
  );
}

export default function Scenes({
  scene,
  mots = [],
  noms = [],
}: {
  scene: NomScene;
  mots?: string[];
  noms?: string[];
}) {
  const DIST: Record<NomScene, number> = { paiements: 7.6, toutEnUn: 8.2, avantApres: 8, etapes: 7.6, voies: 7, modeles: 8.6, tarifs: 8 };
  const cam: [number, number, number] = [0, 0.4, DIST[scene]];
  return (
    <Canvas
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ fov: 32, position: cam, near: 0.1, far: 60 }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.NeutralToneMapping;
        gl.setClearColor(0x000000, 0);
      }}
    >
      <Studio />
      <ambientLight intensity={0.35} />
      <directionalLight position={[3, 5, 4]} intensity={1.1} color="#FFF3DC" />
      {scene === "paiements" ? <Paiements /> : null}
      {scene === "toutEnUn" ? <ToutEnUn mots={mots} /> : null}
      {scene === "avantApres" ? <AvantApres /> : null}
      {scene === "etapes" ? <Etapes mots={mots} /> : null}
      {scene === "voies" ? <Voies /> : null}
      {scene === "modeles" ? <Modeles noms={noms} /> : null}
      {scene === "tarifs" ? <Tarifs /> : null}
      <ContactShadows position={[0, -1.7, 0]} opacity={0.3} scale={14} blur={2.8} far={4} color="#0A2F21" resolution={512} frames={1} />
    </Canvas>
  );
}
