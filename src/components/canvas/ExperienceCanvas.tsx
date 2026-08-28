"use client";

import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { AdaptiveDpr, AdaptiveEvents, Sparkles } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import gsap from "gsap";
import * as THREE from "three";
import { MandalaGate, CopperParticles, GateFires } from "@/components/effects/WorldKit";
import {
  LiveStage,
  MusicUniverse,
  JourneyScene,
  CraftScene,
  LyricalSky,
} from "@/components/scenes/WorldScenes";
import { COLORS } from "@/lib/constants";
import { concertAudio } from "@/lib/audio";
import { gateSync } from "@/lib/gateSync";
import { mouseSync } from "@/lib/mouseSync";
import { useExperienceStore } from "@/store/experienceStore";

function CameraRig() {
  const { camera } = useThree();
  const activeSection = useExperienceStore((s) => s.activeSection);
  const sectionProgress = useExperienceStore((s) => s.sectionProgress);
  const entered = useExperienceStore((s) => s.entered);
  const reducedMotion = useExperienceStore((s) => s.reducedMotion);
  const pos = useMemo(() => new THREE.Vector3(), []);
  const look = useMemo(() => new THREE.Vector3(), []);

  const targets = useMemo(
    () => ({
      hero: { pos: new THREE.Vector3(0, 0.4, 8), look: new THREE.Vector3(0, 0.5, -4) },
      stage: { pos: new THREE.Vector3(0, 3.2, 6), look: new THREE.Vector3(0, 1.5, -22) },
      music: { pos: new THREE.Vector3(0, 0.8, -30), look: new THREE.Vector3(0, 0.2, -38) },
      journey: { pos: new THREE.Vector3(0, 1, -48), look: new THREE.Vector3(0, 0.6, -56) },
      craft: { pos: new THREE.Vector3(0, 0.8, -66), look: new THREE.Vector3(0, 0.4, -74) },
      sky: { pos: new THREE.Vector3(0, 1.2, -84), look: new THREE.Vector3(0, 1, -92) },
      tour: { pos: new THREE.Vector3(0, 0.6, -8), look: new THREE.Vector3(0, 0.4, -14) },
      about: { pos: new THREE.Vector3(0, 0.6, -8), look: new THREE.Vector3(0, 0.4, -14) },
      contact: { pos: new THREE.Vector3(0, 0.4, 6), look: new THREE.Vector3(0, 0.3, -4) },
    }),
    [],
  );

  useFrame((_, delta) => {
    const gateOpenAmount = gateSync.v;
    const t = targets[activeSection] ?? targets.hero;
    pos.copy(t.pos);
    look.copy(t.look);
    if (activeSection === "hero") {
      pos.z = THREE.MathUtils.lerp(8, 2.5, gateOpenAmount);
      if (entered) pos.z = THREE.MathUtils.lerp(pos.z, -2, 0.3);
    }
    if (activeSection === "stage") {
      const angle = sectionProgress * Math.PI * 0.7;
      pos.x = Math.sin(angle) * 9;
      pos.z = 4 - Math.cos(angle) * 5;
      pos.y = 2.2 + sectionProgress * 1.6;
      look.set(0, 1.2, -22);
    }
    if (!reducedMotion) {
      pos.x += mouseSync.x * 0.28;
      pos.y += mouseSync.y * 0.16;
    }
    camera.position.lerp(pos, 1 - Math.exp(-3.2 * delta));
    camera.lookAt(look);
  });
  return null;
}

function GateController() {
  const gateOpen = useExperienceStore((s) => s.gateOpen);
  const setGateOpen = useExperienceStore((s) => s.setGateOpen);
  const setGateProgress = useExperienceStore((s) => s.setGateProgress);
  const setEntered = useExperienceStore((s) => s.setEntered);
  const audioEnabled = useExperienceStore((s) => s.audioEnabled);
  const progress = useRef({ v: 0 });
  const openedOnce = useRef(false);
  const lastPublished = useRef(-1);

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 40) setGateOpen(true);
    };
    const onPointer = (e: PointerEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      if (Math.hypot(x, y) < 0.22) setGateOpen(true);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [setGateOpen]);

  useEffect(() => {
    const id = window.setInterval(() => {
      if (Math.hypot(mouseSync.x, mouseSync.y) < 0.18 && !openedOnce.current) setGateOpen(true);
    }, 400);
    return () => clearInterval(id);
  }, [setGateOpen]);

  useEffect(() => {
    if (!gateOpen) return;
    openedOnce.current = true;
    gsap.to(progress.current, {
      v: 1,
      duration: 3.8,
      ease: "power3.inOut",
      onUpdate: () => {
        gateSync.v = progress.current.v;
        // Throttle React store updates (~12/sec) — was 60 re-renders/sec
        const stepped = Math.round(progress.current.v * 20) / 20;
        if (stepped !== lastPublished.current) {
          lastPublished.current = stepped;
          setGateProgress(stepped);
        }
        if (audioEnabled) concertAudio.setAmbience(0.5 + progress.current.v * 0.5);
      },
      onComplete: () => {
        gateSync.v = 1;
        setGateProgress(1);
        setEntered(true);
      },
    });
  }, [gateOpen, setGateProgress, setEntered, audioEnabled]);

  return null;
}

function HeroLights() {
  const light = useRef<THREE.PointLight>(null);
  const particlesActive = useRef(0.25);
  useFrame(() => {
    if (light.current) light.current.intensity = 2.5 + gateSync.v * 3;
    particlesActive.current = 0.25 + gateSync.v * 0.55;
  });
  return <pointLight ref={light} position={[0, 4, -2]} color={COLORS.copper} intensity={2.5} distance={14} />;
}

function SceneGraph() {
  const activeSection = useExperienceStore((s) => s.activeSection);
  const isMobile = useExperienceStore((s) => s.isMobile);
  const onStage = activeSection === "stage";
  const onHero = activeSection === "hero";
  const onJourney = activeSection === "journey";
  const showFx = onHero || onStage || onJourney;

  return (
    <>
      <color attach="background" args={[COLORS.background]} />
      <fog attach="fog" args={[COLORS.background, 12, 55]} />
      <ambientLight intensity={0.22} />
      <directionalLight position={[4, 8, 2]} intensity={0.35} color="#c8b8ff" />
      <CameraRig />
      <MandalaGate />
      {onHero && <GateFires />}
      <CopperParticles count={isMobile ? 280 : 550} />
      {onHero && (
        <Sparkles count={isMobile ? 14 : 22} scale={[10, 6, 6]} size={3} speed={0.2} color={COLORS.teal} opacity={0.4} />
      )}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -3.5, 0]}>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial color="#070510" />
      </mesh>
      <HeroLights />
      <LiveStage visible={onStage} />
      <MusicUniverse visible={activeSection === "music"} />
      <JourneyScene visible={activeSection === "journey"} />
      <CraftScene visible={activeSection === "craft"} />
      <LyricalSky visible={activeSection === "sky"} />
      {showFx && !isMobile && (
        <EffectComposer multisampling={0}>
          <Bloom intensity={0.55} luminanceThreshold={0.38} mipmapBlur />
          <Vignette offset={0.3} darkness={0.7} />
        </EffectComposer>
      )}
      <AdaptiveDpr pixelated />
      <AdaptiveEvents />
    </>
  );
}

export function ExperienceCanvas() {
  const isMobile = useExperienceStore((s) => s.isMobile);
  const setReady = useExperienceStore((s) => s.setReady);

  return (
    <div className="canvas-root">
      <Canvas
        dpr={isMobile ? [1, 1.15] : [1, 1.4]}
        gl={{
          antialias: false,
          powerPreference: "high-performance",
          alpha: false,
          stencil: false,
          depth: true,
        }}
        camera={{ position: [0, 0.4, 8], fov: 45, near: 0.1, far: 100 }}
        onCreated={({ gl }) => {
          gl.setClearColor(COLORS.background);
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          setReady(true);
        }}
      >
        <Suspense fallback={null}>
          <GateController />
          <SceneGraph />
        </Suspense>
      </Canvas>
    </div>
  );
}
