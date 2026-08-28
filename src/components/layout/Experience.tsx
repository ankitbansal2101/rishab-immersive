"use client";

import dynamic from "next/dynamic";
import { useEffect } from "react";
import {
  SmoothScroll,
  CustomCursor,
  LoadingScreen,
  Navigation,
  HeroOverlay,
  SectionMarkers,
  MusicSection,
  TourSection,
  AboutSection,
  ContactSection,
  SongPreviewPlayer,
  AchievementRail,
} from "@/components/ui/Chrome";
import { useMouseTracker, useSectionObserver, useDeviceFlags } from "@/hooks/useExperience";
import { useExperienceStore } from "@/store/experienceStore";
import { concertAudio } from "@/lib/audio";

const ExperienceCanvas = dynamic(
  () => import("@/components/canvas/ExperienceCanvas").then((m) => m.ExperienceCanvas),
  { ssr: false },
);

function AudioCrossfade() {
  const activeSection = useExperienceStore((s) => s.activeSection);
  const audioEnabled = useExperienceStore((s) => s.audioEnabled);
  useEffect(() => {
    if (!audioEnabled) return;
    const map: Record<string, number> = {
      hero: 0.4,
      stage: 0.7,
      music: 0.55,
      journey: 0.5,
      craft: 0.55,
      sky: 0.35,
      tour: 0.6,
      about: 0.4,
      contact: 0.28,
    };
    concertAudio.setAmbience(map[activeSection] ?? 0.45);
  }, [activeSection, audioEnabled]);
  return null;
}

export function Experience() {
  useDeviceFlags();
  useMouseTracker();
  useSectionObserver();

  return (
    <SmoothScroll>
      <LoadingScreen />
      <CustomCursor />
      <Navigation />
      <ExperienceCanvas />
      <HeroOverlay />
      <AchievementRail />
      <AudioCrossfade />
      <SongPreviewPlayer />
      <main>
        <SectionMarkers />
        <MusicSection />
        <TourSection />
        <AboutSection />
        <ContactSection />
      </main>
    </SmoothScroll>
  );
}
