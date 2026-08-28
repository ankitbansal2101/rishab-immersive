"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { COLORS } from "@/lib/constants";
import { gateSync } from "@/lib/gateSync";
import { useExperienceStore } from "@/store/experienceStore";

export function CopperParticles({ count = 1000, active }: { count?: number; active?: number }) {
  const isMobile = useExperienceStore((s) => s.isMobile);
  const points = useRef<THREE.Points>(null);
  const n = isMobile ? Math.floor(count * 0.35) : count;
  const { positions, speeds } = useMemo(() => {
    const positions = new Float32Array(n * 3);
    const speeds = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = Math.random() * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 14;
      speeds[i] = 0.15 + Math.random() * 0.7;
    }
    return { positions, speeds };
  }, [n]);

  useFrame((_, d) => {
    if (!points.current) return;
    const act = active ?? 0.2 + gateSync.v * 0.5;
    if (act < 0.05) return;
    const arr = points.current.geometry.attributes.position.array as Float32Array;
    for (let i = 0; i < n; i++) {
      arr[i * 3 + 1] += d * 0.12 * speeds[i] * act;
      if (arr[i * 3 + 1] > 8) arr[i * 3 + 1] = -1;
    }
    points.current.geometry.attributes.position.needsUpdate = true;
    (points.current.material as THREE.PointsMaterial).opacity = 0.75 * act;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color={COLORS.copper}
        size={0.032}
        transparent
        opacity={0.5}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  );
}

export function MandalaGate() {
  const left = useRef<THREE.Group>(null);
  const right = useRef<THREE.Group>(null);
  const glow = useRef<THREE.MeshBasicMaterial>(null);

  useFrame(() => {
    const openAmount = gateSync.v;
    if (left.current) left.current.rotation.y = THREE.MathUtils.lerp(left.current.rotation.y, openAmount * 1.1, 0.08);
    if (right.current) right.current.rotation.y = THREE.MathUtils.lerp(right.current.rotation.y, -openAmount * 1.1, 0.08);
    if (glow.current) glow.current.opacity = 0.08 + openAmount * 0.3;
  });

  const Door = ({ side }: { side: "left" | "right" }) => {
    const isLeft = side === "left";
    return (
      <group position={[isLeft ? -2.15 : 2.15, 0, 0]}>
        <group ref={isLeft ? left : right} position={[isLeft ? 2.05 : -2.05, 0, 0]}>
          <mesh>
            <boxGeometry args={[4.1, 7.2, 0.2]} />
            <meshStandardMaterial color="#140e1c" metalness={0.55} roughness={0.4} />
          </mesh>
          {/* Mandala-like concentric rings */}
          {[0.5, 0.9, 1.35, 1.8].map((r, i) => (
            <mesh key={i} position={[0, 0.4, 0.12]} rotation={[0, 0, 0]}>
              <torusGeometry args={[r, 0.03, 8, 48]} />
              <meshStandardMaterial
                color={COLORS.copper}
                emissive={COLORS.copper}
                emissiveIntensity={0.35 + i * 0.1}
                metalness={0.9}
              />
            </mesh>
          ))}
          <mesh position={[0, 0.4, 0.14]}>
            <octahedronGeometry args={[0.22, 0]} />
            <meshStandardMaterial color={COLORS.teal} emissive={COLORS.teal} emissiveIntensity={0.8} />
          </mesh>
          {[-2.5, -1.2, 0.2, 1.6, 2.9].map((y, i) => (
            <mesh key={i} position={[isLeft ? 1.7 : -1.7, y, 0.12]}>
              <sphereGeometry args={[0.07, 12, 12]} />
              <meshStandardMaterial color={COLORS.copper} emissive={COLORS.copper} emissiveIntensity={1.2} toneMapped={false} />
            </mesh>
          ))}
        </group>
      </group>
    );
  };

  return (
    <group position={[0, 0.2, -4]}>
      <mesh position={[0, 4.2, 0.1]}>
        <boxGeometry args={[9.4, 0.5, 0.5]} />
        <meshStandardMaterial color="#0c0814" metalness={0.6} />
      </mesh>
      <mesh position={[0, 4.55, 0.15]}>
        <boxGeometry args={[8.2, 0.14, 0.2]} />
        <meshStandardMaterial color={COLORS.copper} emissive={COLORS.copper} emissiveIntensity={0.45} />
      </mesh>
      {([-4.5, 4.5] as const).map((x) => (
        <group key={x} position={[x, 0.5, 0]}>
          <mesh>
            <boxGeometry args={[0.65, 8.2, 0.65]} />
            <meshStandardMaterial color="#100c18" metalness={0.55} />
          </mesh>
          <pointLight position={[0, 3.6, 0.5]} color={COLORS.copper} intensity={2} distance={6} />
        </group>
      ))}
      <Door side="left" />
      <Door side="right" />
      <mesh position={[0, -3.4, 0.4]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[8, 2.5]} />
        <meshBasicMaterial
          ref={glow}
          color={COLORS.teal}
          transparent
          opacity={0.08}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

export function FloatingSitar({
  position = [0, 0.8, -7] as [number, number, number],
  scale = 1,
  sway = 1,
  glow = 1,
}: {
  position?: [number, number, number];
  scale?: number;
  sway?: number;
  glow?: number;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.y = Math.sin(clock.elapsedTime * 0.35 * sway) * 0.15 * sway;
    ref.current.rotation.z = Math.sin(clock.elapsedTime * 0.22 + position[0]) * 0.06 * sway;
    ref.current.position.y = position[1] + Math.sin(clock.elapsedTime * 0.6 * sway) * 0.08 * sway;
  });
  return (
    <group ref={ref} position={position} scale={scale} rotation={[0.15, 0.4, 0.2]}>
      <mesh position={[0, -0.35, 0]}>
        <sphereGeometry args={[0.55, 24, 18]} />
        <meshStandardMaterial color="#1a1008" roughness={0.55} metalness={0.2} />
      </mesh>
      <mesh position={[0, 0.15, 0]}>
        <sphereGeometry args={[0.38, 20, 16]} />
        <meshStandardMaterial color="#221408" roughness={0.5} />
      </mesh>
      <mesh position={[0, 1.15, 0]}>
        <boxGeometry args={[0.12, 1.8, 0.08]} />
        <meshStandardMaterial color="#2a1a0c" />
      </mesh>
      {[-0.12, 0, 0.12].map((x, i) => (
        <mesh key={i} position={[x, 1.95, 0.06]}>
          <cylinderGeometry args={[0.03, 0.03, 0.12, 8]} />
          <meshStandardMaterial color={COLORS.copper} metalness={0.8} />
        </mesh>
      ))}
      <mesh position={[0, 0.7, 0.05]}>
        <boxGeometry args={[0.02, 2.4, 0.01]} />
        <meshStandardMaterial
          color={COLORS.copper}
          emissive={COLORS.copper}
          emissiveIntensity={1.4 * glow}
          toneMapped={false}
        />
      </mesh>
      <pointLight position={[0.4, 0.5, 0.8]} color={COLORS.copper} intensity={2 * glow} distance={4} />
    </group>
  );
}

/** Soft field of sitars drifting in the deep background */
export function SitarField({ intensity = 1 }: { intensity?: number }) {
  const isMobile = useExperienceStore((s) => s.isMobile);
  const items = useMemo(
    () =>
      [
        { pos: [-6.5, 1.2, -12] as [number, number, number], scale: 0.55, sway: 0.7 },
        { pos: [7.2, 0.4, -14] as [number, number, number], scale: 0.7, sway: 1.1 },
        { pos: [-4.8, -0.2, -20] as [number, number, number], scale: 0.9, sway: 0.5 },
        { pos: [5.5, 2.0, -22] as [number, number, number], scale: 0.45, sway: 1.3 },
        { pos: [0.5, 3.2, -16] as [number, number, number], scale: 0.35, sway: 0.9 },
      ].slice(0, isMobile ? 3 : 5),
    [isMobile],
  );

  return (
    <group>
      {items.map((item, i) => (
        <FloatingSitar
          key={i}
          position={item.pos}
          scale={item.scale * intensity}
          sway={item.sway}
          glow={0.35 * intensity}
        />
      ))}
    </group>
  );
}

const FIRE = {
  core: "#FF6A1A",
  mid: "#FF9A2E",
  tip: "#FFD27A",
  ember: "#FF4D00",
} as const;

/** Rising flame jet — concert fire show column */
export function FireJet({
  position = [0, -1.2, 0] as [number, number, number],
  height = 3.2,
  power = 1,
}: {
  position?: [number, number, number];
  height?: number;
  power?: number;
}) {
  const isMobile = useExperienceStore((s) => s.isMobile);
  const flame = useRef<THREE.Mesh>(null);
  const flame2 = useRef<THREE.Mesh>(null);
  const light = useRef<THREE.PointLight>(null);
  const points = useRef<THREE.Points>(null);
  const count = isMobile ? 24 : 48;

  const { positions, speeds } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 0.35;
      positions[i * 3 + 1] = Math.random() * height;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 0.35;
      speeds[i] = 0.8 + Math.random() * 1.8;
    }
    return { positions, speeds };
  }, [count, height]);

  useFrame(({ clock }, delta) => {
    if (power < 0.05) return;
    const t = clock.elapsedTime;
    const flicker = 0.85 + Math.sin(t * 10 + position[0]) * 0.12;
    if (flame.current) {
      flame.current.scale.set(0.9 + Math.sin(t * 6) * 0.1, flicker * power, 0.9);
      (flame.current.material as THREE.MeshBasicMaterial).opacity = 0.35 * power * flicker;
    }
    if (flame2.current) {
      flame2.current.scale.set(1.05, flicker * power, 1.05);
      (flame2.current.material as THREE.MeshBasicMaterial).opacity = 0.18 * power * flicker;
    }
    if (light.current) {
      light.current.intensity = (3.5 + Math.sin(t * 12) * 1.2) * power;
    }
    // Update embers every other frame
    if (points.current && (Math.floor(t * 30) & 1) === 0) {
      const arr = points.current.geometry.attributes.position.array as Float32Array;
      const step = delta * 2;
      for (let i = 0; i < count; i++) {
        arr[i * 3 + 1] += step * speeds[i] * power;
        if (arr[i * 3 + 1] > height * 1.15) {
          arr[i * 3 + 1] = 0;
          arr[i * 3] = (Math.random() - 0.5) * 0.3;
          arr[i * 3 + 2] = (Math.random() - 0.5) * 0.3;
        }
      }
      points.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <group position={position}>
      {/* Bowl / base */}
      <mesh position={[0, 0.05, 0]}>
        <cylinderGeometry args={[0.35, 0.42, 0.18, 16]} />
        <meshStandardMaterial color="#1a0c08" metalness={0.7} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.12, 0]}>
        <torusGeometry args={[0.32, 0.04, 8, 24]} />
        <meshStandardMaterial color={COLORS.copper} emissive={FIRE.mid} emissiveIntensity={0.4} metalness={0.85} />
      </mesh>
      {/* Inner flame */}
      <mesh ref={flame} position={[0, height * 0.35, 0]}>
        <coneGeometry args={[0.28, height, 12, 1, true]} />
        <meshBasicMaterial
          color={FIRE.core}
          transparent
          opacity={0.4}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* Outer flame halo */}
      <mesh ref={flame2} position={[0, height * 0.4, 0]}>
        <coneGeometry args={[0.45, height * 1.1, 12, 1, true]} />
        <meshBasicMaterial
          color={FIRE.mid}
          transparent
          opacity={0.22}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* Tip glow */}
      <mesh position={[0, height * 0.85, 0]}>
        <sphereGeometry args={[0.18, 12, 12]} />
        <meshBasicMaterial color={FIRE.tip} transparent opacity={0.45} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
      <points ref={points}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color={FIRE.ember}
          size={0.05}
          transparent
          opacity={0.85 * power}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          sizeAttenuation
        />
      </points>
      <pointLight ref={light} position={[0, height * 0.4, 0]} color={FIRE.mid} intensity={4 * power} distance={6} decay={2} />
    </group>
  );
}

/** Full fire-show array for the live stage */
export function FireShow({ active = true }: { active?: boolean }) {
  if (!active) return null;
  return (
    <group>
      <FireJet position={[-4.2, -1.15, -5.5]} height={3.2} power={1} />
      <FireJet position={[4.2, -1.15, -5.5]} height={3.2} power={1} />
    </group>
  );
}

/** Smaller fire bowls flanking the temple gate */
export function GateFires() {
  const group = useRef<THREE.Group>(null);
  useFrame(() => {
    if (!group.current) return;
    group.current.visible = gateSync.v < 0.95;
  });
  return (
    <group ref={group}>
      <FireJet position={[-3.6, -3.35, -2.2]} height={1.5} power={0.55} />
      <FireJet position={[3.6, -3.35, -2.2]} height={1.5} power={0.55} />
    </group>
  );
}
