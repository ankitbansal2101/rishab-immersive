"use client";

import { useEffect } from "react";
import { useExperienceStore } from "@/store/experienceStore";
import { SECTIONS, type SectionId } from "@/lib/constants";
import { mouseSync } from "@/lib/mouseSync";

export function useMouseTracker() {
  const isMobile = useExperienceStore((s) => s.isMobile);
  useEffect(() => {
    if (isMobile) return;
    const onMove = (e: MouseEvent) => {
      mouseSync.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseSync.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [isMobile]);
}

export function useDeviceFlags() {
  const setIsMobile = useExperienceStore((s) => s.setIsMobile);
  const setReducedMotion = useExperienceStore((s) => s.setReducedMotion);
  useEffect(() => {
    const sync = () => {
      setIsMobile(window.innerWidth < 768);
      setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    };
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, [setIsMobile, setReducedMotion]);
}

export function useSectionObserver() {
  const setActiveSection = useExperienceStore((s) => s.setActiveSection);
  const setScrollProgress = useExperienceStore((s) => s.setScrollProgress);
  const setSectionProgress = useExperienceStore((s) => s.setSectionProgress);
  useEffect(() => {
    let raf = 0;
    let lastSection = "";
    let lastProgress = -1;
    const tick = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
      const mid = window.scrollY + window.innerHeight * 0.45;
      for (const s of SECTIONS) {
        const el = document.getElementById(s.id);
        if (!el) continue;
        const top = el.offsetTop;
        const bottom = top + el.offsetHeight;
        if (mid >= top && mid < bottom) {
          const progress = (mid - top) / el.offsetHeight;
          if (s.id !== lastSection) {
            lastSection = s.id;
            setActiveSection(s.id as SectionId);
          }
          if (Math.abs(progress - lastProgress) > 0.02) {
            lastProgress = progress;
            setSectionProgress(progress);
          }
          break;
        }
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [setActiveSection, setScrollProgress, setSectionProgress]);
}
