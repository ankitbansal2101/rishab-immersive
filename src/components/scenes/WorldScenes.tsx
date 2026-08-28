"use client";

import { Suspense, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, Line } from "@react-three/drei";
import * as THREE from "three";
import { COLORS } from "@/lib/constants";
import { SONGS } from "@/data/songs";
import { CRAFT_ITEMS, LYRIC_PHRASES } from "@/data/content";
import { CopperParticles, FloatingSitar, FireShow } from "@/components/effects/WorldKit";
import {
  Jumbotron,
  StadiumBowl,
  StadiumTruss,
  PerformanceBanners,
} from "@/components/effects/Stadium";
import { useExperienceStore } from "@/store/experienceStore";
import { mouseSync } from "@/lib/mouseSync";

export function LiveStage({ visible }: { visible: boolean }) {
  const group = useRef<THREE.Group>(null);
  const sectionProgress = useExperienceStore((s) => s.sectionProgress);
  const activeSection = useExperienceStore((s) => s.activeSection);
  const isMobile = useExperienceStore((s) => s.isMobile);

  useFrame(() => {
    if (!group.current) return;
    group.current.visible = visible;
    if (!visible) return;
    const angle = activeSection === "stage" ? sectionProgress * Math.PI * 0.5 : 0;
    group.current.rotation.y = THREE.MathUtils.lerp(
      group.current.rotation.y,
      angle + mouseSync.x * 0.04,
      0.05,
    );
  });

  if (!visible) return null;

  return (
    <group ref={group} position={[0, -0.6, -20]}>
      <Suspense fallback={null}>
        <Jumbotron active={visible} />
        {!isMobile && <PerformanceBanners active={visible} />}
      </Suspense>
      <StadiumBowl active={visible} />
      <StadiumTruss active={visible} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.15, -6]}>
        <circleGeometry args={[12, 48]} />
        <meshStandardMaterial color="#0a080c" metalness={0.3} roughness={0.6} />
      </mesh>
      <mesh position={[0, -1.0, -7]}>
        <boxGeometry args={[14, 0.3, 7]} />
        <meshStandardMaterial color="#140c0a" metalness={0.4} roughness={0.5} />
      </mesh>
      <mesh position={[0, -1.0, -2]}>
        <boxGeometry args={[3.5, 0.22, 5]} />
        <meshStandardMaterial color="#1a100c" metalness={0.35} roughness={0.55} />
      </mesh>

      <FloatingSitar position={[0, 0.55, -6.5]} scale={1.15} glow={1.1} />
      {!isMobile && (
        <>
          <FloatingSitar position={[-4.2, 0.15, -8]} scale={0.45} sway={0.8} glow={0.35} />
          <FloatingSitar position={[4.2, 0.25, -8]} scale={0.45} sway={1.1} glow={0.35} />
        </>
      )}

      <FireShow active={visible} />

      <spotLight position={[-5, 8, 0]} angle={0.55} penumbra={0.65} intensity={10} color={COLORS.copper} />
      <spotLight position={[5, 8, 0]} angle={0.55} penumbra={0.65} intensity={8} color="#FF9A2E" />
      <pointLight position={[0, 3, 0]} color="#FFD2A0" intensity={2.2} distance={14} />
      <CopperParticles count={isMobile ? 180 : 350} active={visible ? 0.55 : 0} />
    </group>
  );
}

function Vinyl({ song, index, total }: { song: (typeof SONGS)[0]; index: number; total: number }) {
  const ref = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const setPlayingSongId = useExperienceStore((s) => s.setPlayingSongId);
  const setPreviewPlaying = useExperienceStore((s) => s.setPreviewPlaying);
  const a0 = (index / total) * Math.PI * 2;

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const a = a0 + clock.elapsedTime * 0.16;
    ref.current.position.set(Math.cos(a) * 3.3, Math.sin(a * 1.3) * 0.5, Math.sin(a) * 3.3);
    ref.current.rotation.y += 0.01;
    const s = hovered ? 1.4 : 1;
    ref.current.scale.lerp(new THREE.Vector3(s, s, s), 0.12);
  });

  return (
    <group
      ref={ref}
      onPointerEnter={() => {
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerLeave={() => {
        setHovered(false);
        document.body.style.cursor = "none";
      }}
      onClick={(e) => {
        e.stopPropagation();
        setPlayingSongId(song.id);
        setPreviewPlaying(true);
        document.getElementById("discography")?.scrollIntoView({ behavior: "smooth" });
      }}
    >
      <mesh rotation={[Math.PI / 2.4, 0, 0]}>
        <cylinderGeometry args={[0.68, 0.68, 0.04, 48]} />
        <meshStandardMaterial color="#0a0a12" metalness={0.6} />
      </mesh>
      <mesh rotation={[Math.PI / 2.4, 0, 0]} position={[0, 0.025, 0]}>
        <cylinderGeometry args={[0.22, 0.22, 0.02, 32]} />
        <meshStandardMaterial color={song.color} emissive={song.color} emissiveIntensity={hovered ? 0.9 : 0.35} />
      </mesh>
      {hovered && (
        <Html center distanceFactor={8}>
          <div className="vinyl-card">
            <strong>{song.title}</strong>
            <span>
              {song.year} · {song.duration}
            </span>
          </div>
        </Html>
      )}
    </group>
  );
}

export function MusicUniverse({ visible }: { visible: boolean }) {
  const group = useRef<THREE.Group>(null);
  useFrame(() => {
    if (!group.current) return;
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, mouseSync.x * 0.25, 0.04);
  });
  if (!visible) return null;
  return (
    <group ref={group} position={[0, 0, -38]}>
      <pointLight position={[0, 2, 2]} color={COLORS.copper} intensity={3} distance={12} />
      {SONGS.map((song, i) => (
        <Vinyl key={song.id} song={song} index={i} total={SONGS.length} />
      ))}
    </group>
  );
}

export { JourneyScene } from "@/components/scenes/AchievementJourney";

export function CraftScene({ visible }: { visible: boolean }) {
  const group = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  useFrame(({ clock }) => {
    if (!group.current) return;
    group.current.children.forEach((c, i) => {
      const item = CRAFT_ITEMS[i];
      if (!item) return;
      c.position.y = item.position[1] + Math.sin(clock.elapsedTime * 0.7 + i) * 0.1;
      c.rotation.y += hovered === item.id ? 0.03 : 0.008;
    });
  });
  if (!visible) return null;
  return (
    <group ref={group} position={[0, 0, -74]}>
      <ambientLight intensity={0.3} />
      <directionalLight position={[3, 4, 2]} intensity={1.1} color="#ffd2b0" />
      {CRAFT_ITEMS.map((item) => (
        <group
          key={item.id}
          position={item.position}
          onPointerEnter={() => setHovered(item.id)}
          onPointerLeave={() => setHovered(null)}
        >
          <mesh>
            <capsuleGeometry args={[0.25, 0.7, 6, 12]} />
            <meshStandardMaterial color={item.color} metalness={0.45} roughness={0.4} />
          </mesh>
          {hovered === item.id && (
            <Html center distanceFactor={8} position={[0, 0.9, 0]}>
              <div className="instrument-quote">
                <strong>{item.name}</strong>
                <span>{item.quote}</span>
              </div>
            </Html>
          )}
        </group>
      ))}
    </group>
  );
}

export function LyricalSky({ visible }: { visible: boolean }) {
  const group = useRef<THREE.Group>(null);
  const isMobile = useExperienceStore((s) => s.isMobile);
  const [active, setActive] = useState<string | null>(null);
  const field = useMemo(() => {
    const n = isMobile ? 180 : 450;
    const positions = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 28;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return positions;
  }, [isMobile]);
  const connections = useMemo(() => {
    if (!active) return [] as [number, number, number][];
    const idx = LYRIC_PHRASES.findIndex((l) => l.id === active);
    if (idx < 0) return [];
    const o = LYRIC_PHRASES[idx];
    const origin: [number, number, number] = [o.x, o.y, o.z];
    const pts: [number, number, number][] = [];
    LYRIC_PHRASES.filter((_, i) => i !== idx)
      .slice(0, 3)
      .forEach((n) => pts.push(origin, [n.x, n.y, n.z]));
    return pts;
  }, [active]);

  useFrame(({ clock }) => {
    if (!group.current) return;
    group.current.rotation.y = clock.elapsedTime * 0.02;
  });

  if (!visible) return null;

  return (
    <group ref={group} position={[0, 1, -92]}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[field, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#E8F0F0" size={0.025} transparent opacity={0.7} depthWrite={false} sizeAttenuation />
      </points>
      {LYRIC_PHRASES.map((l) => (
        <group key={l.id} position={[l.x, l.y, l.z]}>
          <mesh onPointerEnter={() => setActive(l.id)} onPointerLeave={() => setActive(null)}>
            <sphereGeometry args={[0.08, 12, 12]} />
            <meshStandardMaterial
              color={COLORS.ivory}
              emissive={COLORS.teal}
              emissiveIntensity={active === l.id ? 2 : 0.6}
              toneMapped={false}
            />
          </mesh>
          {active === l.id && (
            <Html center distanceFactor={10} position={[0, 0.25, 0]}>
              <div className="lyric-chip">{l.phrase}</div>
            </Html>
          )}
        </group>
      ))}
      {connections.length > 0 && <Line points={connections} color={COLORS.teal} lineWidth={1} transparent opacity={0.55} />}
    </group>
  );
}
