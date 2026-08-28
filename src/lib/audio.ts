"use client";

import { FEATURED_TRACK } from "@/lib/constants";

type Bed = {
  track: HTMLAudioElement;
  started: boolean;
};

let bed: Bed | null = null;

function ensureBed() {
  if (bed) return bed;
  const track = new Audio(FEATURED_TRACK.src);
  track.loop = true;
  track.preload = "auto";
  track.volume = 0;
  bed = { track, started: false };
  return bed;
}

function fadeTo(el: HTMLAudioElement, to: number, ms = 900) {
  const from = el.volume;
  const start = performance.now();
  const tick = (now: number) => {
    const t = Math.min(1, (now - start) / ms);
    el.volume = from + (to - from) * t;
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

export const concertAudio = {
  async enable(volume = 0.55) {
    const b = ensureBed();
    try {
      if (!b.started) b.track.currentTime = 0;
      await b.track.play();
      b.started = true;
      fadeTo(b.track, volume, 1400);
    } catch {
      // Needs user gesture
    }
  },
  setMaster(volume: number) {
    if (!bed) return;
    bed.track.volume = Math.max(0, Math.min(1, volume));
  },
  setAmbience(amount: number) {
    if (!bed || bed.track.paused) return;
    bed.track.volume = Math.max(0.12, Math.min(0.85, 0.55 * amount * 1.35));
  },
  setCheer(_a: number) {},
  async disable() {
    if (!bed) return;
    const el = bed.track;
    const from = el.volume;
    const start = performance.now();
    await new Promise<void>((resolve) => {
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / 500);
        el.volume = from * (1 - t);
        if (t < 1) requestAnimationFrame(tick);
        else {
          el.pause();
          resolve();
        }
      };
      requestAnimationFrame(tick);
    });
  },
};
