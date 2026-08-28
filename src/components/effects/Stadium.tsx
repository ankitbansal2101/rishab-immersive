"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import { COLORS } from "@/lib/constants";
import { PERFORMANCE_STILLS } from "@/data/content";
import { useExperienceStore } from "@/store/experienceStore";

/** Fewer stills = less VRAM / decode cost */
const JUMBO_STILLS = PERFORMANCE_STILLS.slice(0, 4);
const BANNER_STILLS = [
  PERFORMANCE_STILLS[0],
  PERFORMANCE_STILLS[2],
  PERFORMANCE_STILLS[4],
  PERFORMANCE_STILLS[6],
];

export function Jumbotron({ active = true }: { active?: boolean }) {
  const textures = useTexture(JUMBO_STILLS) as THREE.Texture[];
  const mat = useRef<THREE.MeshBasicMaterial>(null);
  const idx = useRef(0);
  const nextAt = useRef(0);

  useMemo(() => {
    textures.forEach((t) => {
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 4;
      t.minFilter = THREE.LinearFilter;
      t.generateMipmaps = false;
    });
  }, [textures]);

  useFrame(({ clock }) => {
    if (!active || !mat.current || !textures.length) return;
    const t = clock.elapsedTime;
    if (t > nextAt.current) {
      idx.current = (idx.current + 1) % textures.length;
      mat.current.map = textures[idx.current];
      mat.current.needsUpdate = true;
      nextAt.current = t + 5.5;
    }
  });

  return (
    <group position={[0, 5.2, -16]}>
      <mesh>
        <planeGeometry args={[22, 9]} />
        <meshBasicMaterial ref={mat} map={textures[0]} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0, -0.08]}>
        <boxGeometry args={[22.6, 9.5, 0.2]} />
        <meshStandardMaterial color="#0a0608" metalness={0.6} roughness={0.5} />
      </mesh>
    </group>
  );
}

export function StadiumBowl({ active = true }: { active?: boolean }) {
  const isMobile = useExperienceStore((s) => s.isMobile);
  const crowd = useRef<THREE.Points>(null);
  const count = isMobile ? 280 : 700;

  const { positions, colors } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const c = new THREE.Color();
    for (let i = 0; i < count; i++) {
      const ring = 0.35 + Math.random() * 0.65;
      const a = (Math.random() * 0.72 + 0.14) * Math.PI;
      const r = 8 + ring * 14;
      positions[i * 3] = Math.cos(a) * r;
      positions[i * 3 + 1] = -0.2 + ring * 6.5 + Math.random() * 0.4;
      positions[i * 3 + 2] = Math.sin(a) * r * 0.55 + 2;
      const pick = Math.random();
      if (pick < 0.55) c.set("#FFE8C8");
      else if (pick < 0.8) c.set(COLORS.copper);
      else c.set(COLORS.teal);
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    return { positions, colors };
  }, [count]);

  useFrame(({ clock }) => {
    if (!active || !crowd.current) return;
    // Opacity pulse only — no per-particle position writes
    const mat = crowd.current.material as THREE.PointsMaterial;
    mat.opacity = 0.5 + Math.sin(clock.elapsedTime * 1.2) * 0.1;
  });

  const tiers = useMemo(
    () =>
      [0, 1, 2, 3].map((tier) => ({
        y: tier * 1.35,
        z: 3 + tier * 2.4,
        w: 16 + tier * 5,
      })),
    [],
  );

  return (
    <group position={[0, -1.2, -2]}>
      {tiers.map((t, i) => (
        <mesh key={i} position={[0, t.y, t.z]} rotation={[-0.18, 0, 0]}>
          <boxGeometry args={[t.w, 0.35, 2.2]} />
          <meshStandardMaterial color="#0c0a10" roughness={0.9} />
        </mesh>
      ))}
      {([-1, 1] as const).map((side) =>
        [0, 1, 2].map((tier) => (
          <mesh
            key={`${side}-${tier}`}
            position={[side * (10 + tier * 1.2), tier * 1.2, -4 + tier * 0.8]}
            rotation={[0, -side * 0.55, side * 0.08]}
          >
            <boxGeometry args={[3.5, 0.35, 8]} />
            <meshStandardMaterial color="#0b0910" roughness={0.9} />
          </mesh>
        )),
      )}
      <points ref={crowd}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.08}
          vertexColors
          transparent
          opacity={0.6}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

export function StadiumTruss({ active = true }: { active?: boolean }) {
  const lights = useMemo(
    () =>
      [-6, 0, 6].map((x, i) => ({
        x,
        color: i % 2 === 0 ? COLORS.copper : "#FF6A1A",
      })),
    [],
  );
  const group = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!active || !group.current) return;
    group.current.children.forEach((child, i) => {
      const sl = child.children.find((c) => c.type === "SpotLight") as THREE.SpotLight | undefined;
      if (sl) sl.intensity = 6 + Math.sin(clock.elapsedTime * 1.6 + i) * 2;
    });
  });

  return (
    <group ref={group} position={[0, 8.5, -8]}>
      <mesh>
        <boxGeometry args={[16, 0.12, 0.12]} />
        <meshStandardMaterial color="#151018" metalness={0.8} />
      </mesh>
      {lights.map((l, i) => (
        <group key={i} position={[l.x, -0.2, 0]}>
          <mesh>
            <boxGeometry args={[0.35, 0.2, 0.35]} />
            <meshStandardMaterial color="#111" metalness={0.6} />
          </mesh>
          <spotLight
            position={[0, -0.3, 0]}
            angle={0.4}
            penumbra={0.6}
            intensity={8}
            color={l.color}
            distance={22}
          />
        </group>
      ))}
    </group>
  );
}

export function PerformanceBanners({ active = true }: { active?: boolean }) {
  const textures = useTexture(BANNER_STILLS) as THREE.Texture[];

  useMemo(() => {
    textures.forEach((t) => {
      t.colorSpace = THREE.SRGBColorSpace;
      t.generateMipmaps = false;
      t.minFilter = THREE.LinearFilter;
    });
  }, [textures]);

  if (!active) return null;

  const banners = [
    { pos: [-9.5, 3.2, -10] as [number, number, number], rot: [0, 0.5, 0] as [number, number, number], map: 0 },
    { pos: [9.5, 3.2, -10] as [number, number, number], rot: [0, -0.5, 0] as [number, number, number], map: 1 },
  ];

  return (
    <group>
      {banners.map((b, i) => (
        <mesh key={i} position={b.pos} rotation={b.rot}>
          <planeGeometry args={[4.2, 2.4]} />
          <meshBasicMaterial map={textures[b.map]} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}
