"use client";

import { useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { MILESTONES } from "@/data/content";
import { COLORS } from "@/lib/constants";
import { useExperienceStore } from "@/store/experienceStore";

function AchievementNote({
  index,
  total,
  year,
  title,
  description,
  active,
}: {
  index: number;
  total: number;
  year: string;
  title: string;
  description: string;
  active: boolean;
}) {
  const group = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const t0 = index / Math.max(1, total - 1);
  const lit = active || hovered;

  useFrame(({ clock }) => {
    if (!group.current) return;
    const wave = Math.sin(clock.elapsedTime * 0.75 + index) * 0.12;
    const x = (t0 - 0.5) * 11;
    const y = Math.sin(t0 * Math.PI) * 1.55 + wave;
    const z = Math.cos(t0 * Math.PI * 2) * 0.7;
    group.current.position.set(x, y, z);
    const s = lit ? 1.35 : 1;
    group.current.scale.lerp(new THREE.Vector3(s, s, s), 0.12);
  });

  return (
    <group
      ref={group}
      onPointerEnter={() => {
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerLeave={() => {
        setHovered(false);
        document.body.style.cursor = "none";
      }}
    >
      {/* Soft halo */}
      <mesh scale={1.8}>
        <sphereGeometry args={[0.18, 12, 10]} />
        <meshBasicMaterial
          color={COLORS.copper}
          transparent
          opacity={lit ? 0.22 : 0.08}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      {/* Note head — glowing copper orb */}
      <mesh>
        <sphereGeometry args={[0.2, 20, 16]} />
        <meshStandardMaterial
          color={COLORS.copper}
          emissive={COLORS.copper}
          emissiveIntensity={lit ? 1.6 : 0.7}
          metalness={0.45}
          roughness={0.28}
          toneMapped={false}
        />
      </mesh>
      {/* Stem hanging like Jasleen notes */}
      <mesh position={[0.1, 0.42, 0]}>
        <boxGeometry args={[0.035, 0.55, 0.035]} />
        <meshStandardMaterial
          color={COLORS.bronze}
          emissive={COLORS.copper}
          emissiveIntensity={lit ? 0.7 : 0.35}
        />
      </mesh>
      {lit && (
        <Html distanceFactor={6.5} position={[0, 0.95, 0]} center style={{ pointerEvents: "none" }}>
          <div className="note-card note-card--achieve">
            <span className="note-card__year">{year}</span>
            <strong className="note-card__title">{title}</strong>
            <p className="note-card__desc">{description}</p>
          </div>
        </Html>
      )}
      <pointLight color={COLORS.copper} intensity={lit ? 2.2 : 0.55} distance={3.5} />
    </group>
  );
}

/** Jasleen-style achievement constellation — copper curve + glowing orbs */
export function JourneyScene({ visible }: { visible: boolean }) {
  const group = useRef<THREE.Group>(null);
  const sectionProgress = useExperienceStore((s) => s.sectionProgress);
  const activeSection = useExperienceStore((s) => s.activeSection);
  const isMobile = useExperienceStore((s) => s.isMobile);

  const milestones = useMemo(
    () => MILESTONES.slice(0, isMobile ? 7 : MILESTONES.length),
    [isMobile],
  );

  const activeIndex = Math.min(
    milestones.length - 1,
    Math.max(0, Math.floor(sectionProgress * milestones.length)),
  );

  const curve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-6, 0.1, 0),
        new THREE.Vector3(-3, 1.35, 0.45),
        new THREE.Vector3(0.2, 0.35, -0.35),
        new THREE.Vector3(2.8, 1.6, 0.35),
        new THREE.Vector3(6, 0.15, 0),
      ]),
    [],
  );

  useFrame(() => {
    if (!group.current) return;
    group.current.visible = visible;
    if (!visible) return;
    group.current.position.x = THREE.MathUtils.lerp(
      group.current.position.x,
      activeSection === "journey" ? -sectionProgress * 2.2 : 0,
      0.06,
    );
  });

  if (!visible) return null;

  return (
    <group ref={group} position={[0, 0.6, -56]}>
      <mesh>
        <tubeGeometry args={[curve, 64, 0.022, 8, false]} />
        <meshBasicMaterial color={COLORS.copper} transparent opacity={0.55} />
      </mesh>
      {/* Soft under-glow on the path */}
      <mesh position={[0, -0.05, 0]}>
        <tubeGeometry args={[curve, 48, 0.06, 6, false]} />
        <meshBasicMaterial
          color={COLORS.copper}
          transparent
          opacity={0.12}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      <pointLight position={[0, 2, 2]} color={COLORS.copper} intensity={2.5} distance={14} />
      {milestones.map((m, i) => (
        <AchievementNote
          key={m.id}
          index={i}
          total={milestones.length}
          year={m.year}
          title={m.title}
          description={m.description}
          active={activeSection === "journey" && i === activeIndex}
        />
      ))}
    </group>
  );
}
