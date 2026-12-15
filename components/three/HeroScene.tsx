"use client";

import { useLayoutEffect, useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, RoundedBox } from "@react-three/drei";
import { textureBadge, textureBulle, textureEcran, textureProduit } from "./textures";
import { DUREE_INTRO, clamp, easeInOut, easeOutBack, easeOutCubic, lerp, phase } from "./timeline";

/**
 * Scène 3D du hero : un téléphone avec la boutique d'exemple, autour duquel les produits, les pastilles de
 * couleur, le message WhatsApp et le badge « En ligne » arrivent de tous les côtés et s'assemblent (7 s),
 * puis la caméra se pose et la scène respire doucement. Défilement : la caméra tourne légèrement.
 * Tout est une fonction pure du temps (`fixedT` permet de figer ou d'enregistrer une image précise).
 * Matériaux PBR, environnement de studio sans réseau (Lightformers), ombre de contact douce.
 */

type V3 = [number, number, number];
interface Piece {
  fin: V3;
  rotFin: V3;
  debut: V3;
  rotDebut: V3;
  t0: number;
  d: number;
}

const TUILES: Piece[] = [
  { fin: [-1.55, 0.9, 0.5], rotFin: [0, 0.38, 0.05], debut: [-7, 4.5, -4], rotDebut: [1.6, -1.4, 0.9], t0: 0.9, d: 1.9 },
  { fin: [-1.7, -0.4, 0.3], rotFin: [0, 0.3, -0.04], debut: [-8, -3, 3], rotDebut: [-1.2, 1.8, -1.2], t0: 1.4, d: 1.9 },
  { fin: [1.55, 0.6, 0.6], rotFin: [0, -0.4, 0.04], debut: [7, 5, -3], rotDebut: [1.1, 1.5, 1.4], t0: 1.9, d: 1.9 },
  { fin: [1.4, -0.9, 0.9], rotFin: [0, -0.34, -0.05], debut: [8, -4, 4], rotDebut: [-1.5, -1.2, 0.8], t0: 2.4, d: 1.9 },
];
const PASTILLES: { piece: Piece; couleur: string }[] = [
  { piece: { fin: [-0.95, 1.72, 0.55], rotFin: [0.2, 0.5, 0.3], debut: [-6, 6, 2], rotDebut: [3, 2, 1], t0: 3.2, d: 1.5 }, couleur: "#0E4430" },
  { piece: { fin: [-0.55, 1.95, 0.7], rotFin: [0.1, 0.4, -0.2], debut: [0, 7, 3], rotDebut: [2, -2, 2], t0: 3.5, d: 1.5 }, couleur: "#1F3B5B" },
  { piece: { fin: [-0.12, 1.78, 0.62], rotFin: [0.3, 0.6, 0.2], debut: [6, 6, 2], rotDebut: [-3, 2, -1], t0: 3.8, d: 1.5 }, couleur: "#9C3D1E" },
];
const BULLE: Piece = { fin: [0.85, -1.25, 1.2], rotFin: [0, -0.3, 0.03], debut: [7, -2, 4], rotDebut: [0, -1.4, 0.4], t0: 4.4, d: 1.5 };
const BADGE_T0 = 5.7;

function pose(p: Piece, t: number, g: THREE.Object3D, ecart = 1) {
  const k = easeOutBack(phase(t, p.t0, p.t0 + p.d), 0.9);
  const vu = t >= p.t0;
  g.visible = vu;
  g.position.set(lerp(p.debut[0], p.fin[0] * ecart, k), lerp(p.debut[1], p.fin[1], k), lerp(p.debut[2], p.fin[2], k));
  g.rotation.set(lerp(p.rotDebut[0], p.rotFin[0], k), lerp(p.rotDebut[1], p.rotFin[1], k), lerp(p.rotDebut[2], p.rotFin[2], k));
}

function Contenu({ fixedT, scrollRef }: { fixedT?: number; scrollRef?: RefObject<number> }) {
  const tex = useMemo(
    () => ({ ecran: textureEcran(), produits: [0, 1, 2, 3].map(textureProduit), bulle: textureBulle(), badge: textureBadge() }),
    [],
  );
  const telRef = useRef<THREE.Group>(null);
  const tuiles = useRef<(THREE.Group | null)[]>([]);
  const pastilles = useRef<(THREE.Group | null)[]>([]);
  const bulleRef = useRef<THREE.Group>(null);
  const badgeRef = useRef<THREE.Group>(null);
  const eclats = useRef<THREE.InstancedMesh>(null);
  const racine = useRef<THREE.Group>(null);
  const factice = useMemo(() => new THREE.Object3D(), []);
  const vecteurs = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => {
        const a = (i / 22) * Math.PI * 2 + (i % 3) * 0.3;
        const r = 1.6 + (i % 4) * 0.45;
        return { dx: Math.cos(a) * r, dy: Math.sin(a) * r * 0.8 + 0.3, dz: ((i % 5) - 2) * 0.35, rot: (i % 2 ? 1 : -1) * (2 + i * 0.4), s: 0.05 + (i % 3) * 0.025 };
      }),
    [],
  );

  useLayoutEffect(() => {
    const m = eclats.current;
    if (!m) return;
    const couleurs = ["#1DB954", "#E9A23B", "#9C3D1E", "#FCF9F1"].map((c) => new THREE.Color(c));
    vecteurs.forEach((_, i) => m.setColorAt(i, couleurs[i % 4]));
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }, [vecteurs]);

  useFrame(({ clock, camera, size }) => {
    const ext = (window as unknown as { __filmT?: number }).__filmT;
    const t = ext ?? fixedT ?? clock.elapsedTime;
    const defil = clamp(scrollRef?.current ?? 0);
    const repos = Math.max(0, t - DUREE_INTRO);
    const format = size.width / Math.max(size.height, 1);
    const ecart = (1 + defil * 0.25) * clamp(format / 1.3, 0.5, 1);
    const recul = clamp(1.3 / format, 1, 1.4) * (format < 0.7 ? 0.92 : 1);

    // Téléphone : arrive en tournant, se pose, puis respire.
    const tel = telRef.current;
    if (tel) {
      const k = easeOutBack(phase(t, 0.1, 1.9), 0.7);
      tel.position.set(0, lerp(-1.4, 0, k) + Math.sin(repos * 0.7) * 0.04, lerp(-1.5, 0, k));
      tel.rotation.set(lerp(0.5, 0, k), lerp(-1.3, -0.3, k) + Math.sin(repos * 0.35) * 0.06, lerp(0.2, 0, k));
      const s = lerp(0.55, 1, easeOutCubic(phase(t, 0.1, 1.5)));
      tel.scale.setScalar(s);
    }
    tuiles.current.forEach((g, i) => {
      if (!g) return;
      pose(TUILES[i], t, g, ecart);
      g.position.y += Math.sin(repos * 0.8 + i * 1.7) * 0.05;
    });
    pastilles.current.forEach((g, i) => {
      if (!g) return;
      pose(PASTILLES[i].piece, t, g, ecart);
      g.position.y += Math.sin(repos * 0.9 + i) * 0.04;
      g.rotation.y += repos * 0.15;
    });
    if (bulleRef.current) {
      pose(BULLE, t, bulleRef.current, ecart);
      bulleRef.current.position.y += Math.sin(repos * 0.7 + 2) * 0.04;
    }
    // Badge « En ligne » : tombe d'en haut avec un rebond, puis éclats.
    const badge = badgeRef.current;
    if (badge) {
      const k = phase(t, BADGE_T0, BADGE_T0 + 0.75);
      badge.visible = t >= BADGE_T0;
      const s = lerp(3, 1, easeOutBack(k, 1.4));
      badge.scale.setScalar(s);
      badge.position.set(1.25 * ecart, 1.55 + Math.sin(repos * 0.8) * 0.04, 0.9);
      badge.rotation.set(0, -0.25, lerp(-0.5, -0.1, easeOutCubic(k)));
    }
    const e = eclats.current;
    if (e) {
      const k = phase(t, BADGE_T0 + 0.35, BADGE_T0 + 3.2);
      e.visible = k > 0 && k < 1;
      vecteurs.forEach((v, i) => {
        const p = easeOutCubic(k);
        factice.position.set(1.25 * ecart + v.dx * p, 1.55 + v.dy * p, 0.9 + v.dz * p);
        factice.rotation.set(p * v.rot, p * v.rot * 0.7, 0);
        factice.scale.setScalar(v.s * (1 - k * k) * 2.2);
        factice.updateMatrix();
        e.setMatrixAt(i, factice.matrix);
      });
      e.instanceMatrix.needsUpdate = true;
    }

    // Caméra : plongée serrée, puis recul en arc jusqu'à la pose de repos ; le défilement la fait tourner un peu.
    const c = easeInOut(phase(t, 0, DUREE_INTRO - 0.5));
    const ang = lerp(-0.7, 0, c) + defil * 0.55 + Math.sin(repos * 0.25) * 0.05;

    const dist = lerp(3.3, 8.4 * recul, c) + defil * 1.4;
    const haut = lerp(0.1, 0.35, c);
    camera.position.set(Math.sin(ang) * dist, haut, Math.cos(ang) * dist);
    camera.lookAt(0, lerp(0, 0.22, c), 0);
    if (racine.current) racine.current.rotation.y = 0;
  });

  return (
    <group ref={racine}>
      <group ref={telRef}>
        <RoundedBox args={[1.2, 2.4, 0.14]} radius={0.15} smoothness={5} castShadow>
          <meshPhysicalMaterial color="#15190F" metalness={0.75} roughness={0.28} clearcoat={0.6} clearcoatRoughness={0.25} />
        </RoundedBox>
        <mesh position={[0, 0, 0.0715]}>
          <planeGeometry args={[1.06, 2.24]} />
          <meshStandardMaterial map={tex.ecran} emissiveMap={tex.ecran} emissive="#ffffff" emissiveIntensity={0.85} color="#000000" transparent toneMapped={false} />
        </mesh>
        <mesh position={[0, 1.02, 0.08]}>
          <capsuleGeometry args={[0.035, 0.18, 4, 8]} />
          <meshStandardMaterial color="#15190F" roughness={0.5} />
          <group rotation={[0, 0, Math.PI / 2]} />
        </mesh>
      </group>

      {TUILES.map((_, i) => (
        <group key={i} ref={(g) => void (tuiles.current[i] = g)} visible={false}>
          <RoundedBox args={[0.78, 0.78, 0.05]} radius={0.05} smoothness={4}>
            <meshStandardMaterial color="#FCF9F1" roughness={0.5} />
          </RoundedBox>
          <mesh position={[0, 0, 0.0265]}>
            <planeGeometry args={[0.7, 0.7]} />
            <meshStandardMaterial map={tex.produits[i]} roughness={0.55} />
          </mesh>
        </group>
      ))}

      {PASTILLES.map((p, i) => (
        <group key={p.couleur} ref={(g) => void (pastilles.current[i] = g)} visible={false}>
          <RoundedBox args={[0.3, 0.3, 0.3]} radius={0.06} smoothness={4}>
            <meshPhysicalMaterial color={p.couleur} roughness={0.35} clearcoat={0.7} />
          </RoundedBox>
        </group>
      ))}

      <group ref={bulleRef} visible={false}>
        <RoundedBox args={[1.5, 0.72, 0.06]} radius={0.12} smoothness={4}>
          <meshStandardMaterial color="#D9FDD3" roughness={0.45} />
        </RoundedBox>
        <mesh position={[0, 0, 0.0305]}>
          <planeGeometry args={[1.4, 0.655]} />
          <meshStandardMaterial map={tex.bulle} roughness={0.5} />
        </mesh>
      </group>

      <group ref={badgeRef} visible={false}>
        <RoundedBox args={[0.95, 0.37, 0.07]} radius={0.07} smoothness={4}>
          <meshPhysicalMaterial color="#1DB954" roughness={0.3} clearcoat={0.8} />
        </RoundedBox>
        <mesh position={[0, 0, 0.0355]}>
          <planeGeometry args={[0.85, 0.33]} />
          <meshStandardMaterial map={tex.badge} roughness={0.4} />
        </mesh>
      </group>

      <instancedMesh ref={eclats} args={[undefined, undefined, vecteurs.length]} visible={false} frustumCulled={false}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial roughness={0.4} metalness={0.1} />
      </instancedMesh>

      <ContactShadows position={[0, -1.55, 0]} opacity={0.38} scale={9} blur={2.8} far={3.2} color="#0A2F21" resolution={512} frames={1} />
    </group>
  );
}

/** Environnement de studio : panneaux lumineux (aucun fichier HDR à télécharger). */
export function Studio() {
  return (
    <Environment resolution={256} frames={1} background={false}>
      <color attach="background" args={["#EDE6D2"]} />
      <Lightformer form="rect" intensity={3.2} color="#FFF6E3" position={[-4, 3, 4]} scale={[5, 3, 1]} />
      <Lightformer form="rect" intensity={1.6} color="#DDEBDF" position={[5, 1, 3]} scale={[3, 5, 1]} />
      <Lightformer form="ring" intensity={2.2} color="#FFFFFF" position={[0, 5, -2]} scale={4} />
      <Lightformer form="rect" intensity={0.9} color="#F3DDD2" position={[0, -3, 3]} scale={[8, 1.5, 1]} />
    </Environment>
  );
}

export default function HeroScene({
  fixedT,
  scrollRef,
  actif = true,
}: {
  fixedT?: number;
  scrollRef?: RefObject<number>;
  actif?: boolean;
}) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={actif ? "always" : "never"}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance", preserveDrawingBuffer: fixedT !== undefined }}
      camera={{ fov: 32, position: [0, 0.1, 3.3], near: 0.1, far: 60 }}
      style={{ background: "transparent" }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.NeutralToneMapping;
        gl.toneMappingExposure = 1.0;
        gl.setClearColor(0x000000, 0);
      }}
    >
      <Studio />
      <ambientLight intensity={0.35} />
      <directionalLight position={[3, 5, 4]} intensity={1.1} color="#FFF3DC" />
      <Contenu fixedT={fixedT} scrollRef={scrollRef} />
    </Canvas>
  );
}
