import { create } from "zustand";
import type { SectionId } from "@/lib/constants";

type State = {
  ready: boolean;
  gateOpen: boolean;
  gateProgress: number;
  entered: boolean;
  activeSection: SectionId;
  scrollProgress: number;
  sectionProgress: number;
  mouse: { x: number; y: number };
  audioEnabled: boolean;
  audioVolume: number;
  playingSongId: string | null;
  previewPlaying: boolean;
  isMobile: boolean;
  reducedMotion: boolean;
  setReady: (v: boolean) => void;
  setGateOpen: (v: boolean) => void;
  setGateProgress: (v: number) => void;
  setEntered: (v: boolean) => void;
  setActiveSection: (id: SectionId) => void;
  setScrollProgress: (v: number) => void;
  setSectionProgress: (v: number) => void;
  setMouse: (x: number, y: number) => void;
  setAudioEnabled: (v: boolean) => void;
  setPlayingSongId: (id: string | null) => void;
  setPreviewPlaying: (v: boolean) => void;
  setIsMobile: (v: boolean) => void;
  setReducedMotion: (v: boolean) => void;
};

export const useExperienceStore = create<State>((set) => ({
  ready: false,
  gateOpen: false,
  gateProgress: 0,
  entered: false,
  activeSection: "hero",
  scrollProgress: 0,
  sectionProgress: 0,
  mouse: { x: 0, y: 0 },
  audioEnabled: false,
  audioVolume: 0.45,
  playingSongId: null,
  previewPlaying: false,
  isMobile: false,
  reducedMotion: false,
  setReady: (ready) => set({ ready }),
  setGateOpen: (gateOpen) => set({ gateOpen }),
  setGateProgress: (gateProgress) => set({ gateProgress }),
  setEntered: (entered) => set({ entered }),
  setActiveSection: (activeSection) => set({ activeSection }),
  setScrollProgress: (scrollProgress) => set({ scrollProgress }),
  setSectionProgress: (sectionProgress) => set({ sectionProgress }),
  setMouse: (x, y) => set({ mouse: { x, y } }),
  setAudioEnabled: (audioEnabled) => set({ audioEnabled }),
  setPlayingSongId: (playingSongId) => set({ playingSongId }),
  setPreviewPlaying: (previewPlaying) => set({ previewPlaying }),
  setIsMobile: (isMobile) => set({ isMobile }),
  setReducedMotion: (reducedMotion) => set({ reducedMotion }),
}));
