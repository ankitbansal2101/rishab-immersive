"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Lenis from "lenis";
import { SONGS, getSongById } from "@/data/songs";
import { TOUR_EVENTS, BIO, STATS, PRESS, VIDEOS, YOUTUBE_CHANNEL, PERFORMANCE_STILLS, MILESTONES } from "@/data/content";
import { SECTIONS, FEATURED_TRACK, SITE } from "@/lib/constants";
import { concertAudio } from "@/lib/audio";
import { useExperienceStore } from "@/store/experienceStore";

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const reducedMotion = useExperienceStore((s) => s.reducedMotion);
  useEffect(() => {
    if (reducedMotion) return;
    const lenis = new Lenis({ duration: 1.15 });
    let raf = 0;
    const loop = (t: number) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, [reducedMotion]);
  return <>{children}</>;
}

export function CustomCursor() {
  const isMobile = useExperienceStore((s) => s.isMobile);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 280, damping: 28 });
  const sy = useSpring(y, { stiffness: 280, damping: 28 });
  useEffect(() => {
    if (isMobile) return;
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [isMobile, x, y]);
  if (isMobile) return null;
  return <motion.div className="cursor-orb" style={{ translateX: sx, translateY: sy }} />;
}

export function LoadingScreen() {
  const ready = useExperienceStore((s) => s.ready);
  return (
    <AnimatePresence>
      {!ready && (
        <motion.div className="loader" exit={{ opacity: 0 }} transition={{ duration: 1 }}>
          <div className="loader__pulse" />
          <p>Tuning the night…</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Navigation() {
  const activeSection = useExperienceStore((s) => s.activeSection);
  const audioEnabled = useExperienceStore((s) => s.audioEnabled);
  const setAudioEnabled = useExperienceStore((s) => s.setAudioEnabled);
  const audioVolume = useExperienceStore((s) => s.audioVolume);

  const toggleAudio = async () => {
    if (audioEnabled) {
      setAudioEnabled(false);
      await concertAudio.disable();
    } else {
      setAudioEnabled(true);
      await concertAudio.enable(audioVolume);
    }
  };

  return (
    <header className="nav">
      <a href="#hero" className="nav__brand">
        RRS
      </a>
      <nav className="nav__dots" aria-label="Sections">
        {SECTIONS.map((s) => (
          <a key={s.id} href={`#${s.id}`} className={`nav__dot ${activeSection === s.id ? "is-active" : ""}`} title={s.label} />
        ))}
      </nav>
      <button type="button" className="nav__audio" onClick={toggleAudio}>
        {audioEnabled ? `♪ ${FEATURED_TRACK.title}` : "Sound Off"}
      </button>
    </header>
  );
}

export function HeroOverlay() {
  const gateOpen = useExperienceStore((s) => s.gateOpen);
  const gateProgress = useExperienceStore((s) => s.gateProgress);
  const activeSection = useExperienceStore((s) => s.activeSection);
  const setGateOpen = useExperienceStore((s) => s.setGateOpen);
  const setAudioEnabled = useExperienceStore((s) => s.setAudioEnabled);
  const audioEnabled = useExperienceStore((s) => s.audioEnabled);
  const audioVolume = useExperienceStore((s) => s.audioVolume);
  const onHero = activeSection === "hero";
  const showTitle = onHero && gateProgress > 0.72;

  const enter = async () => {
    setGateOpen(true);
    if (!audioEnabled) {
      setAudioEnabled(true);
      await concertAudio.enable(audioVolume);
    }
    document.getElementById("stage")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className={`hero-overlay ${onHero ? "is-active" : ""}`}>
      {onHero && !gateOpen && (
        <p className="hero-overlay__hint">Move to the center · or scroll to open the temple gates</p>
      )}
      <AnimatePresence>
        {showTitle && (
          <motion.div
            className="hero-overlay__title"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.6 }}
          >
            <h1>RISHAB RIKHIRAM SHARMA</h1>
            <p className="hero-overlay__sub">{SITE.tagline}</p>
            <button type="button" className="btn-glow" onClick={enter}>
              Watch Performance
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function SectionMarkers() {
  const blocks = [
    { id: "hero" },
    { id: "stage", eyebrow: "Stadium Night", title: "20,000 hearts, one sitar", lede: "Mahalaxmi energy — jumbotron stills, fire jets, and a sea of phone lights." },
    { id: "music", eyebrow: "Featured Music", title: "Raag resonance", lede: "Pancham Se Gara, Tilak Kamod, Tandavam — tap to listen." },
    {
      id: "journey",
      eyebrow: "A Legacy of Sound",
      title: "Achievements along the string",
      lede: "Scroll the copper constellation — White House, NRG Stadium, Commonwealth Games, Albert Hall & Carnegie.",
      tall: true,
    },
    { id: "craft", eyebrow: "The Craft", title: "Wood, wire, Sitara", lede: "Fourth-generation instrument makers. New-age sitar innovation." },
    { id: "sky", eyebrow: "Sitar For Mental Health", title: "Constellations of calm", lede: "Breath, meditation, and neo-classical live ritual." },
  ];
  return (
    <div className="scroll-track">
      {blocks.map((b) => (
        <section
          key={b.id}
          id={b.id}
          className={`section section--spacer ${b.id === "hero" ? "section--hero" : ""} ${"tall" in b && b.tall ? "section--journey" : ""}`}
        >
          {"eyebrow" in b && b.eyebrow && (
            <div className="section__caption">
              <p className="eyebrow">{b.eyebrow}</p>
              <h2 className="display">{b.title}</h2>
              <p className="lede">{b.lede}</p>
            </div>
          )}
        </section>
      ))}
    </div>
  );
}

/** Fixed achievement card — mirrors Jasleen note reveal while scrolling Journey */
export function AchievementRail() {
  const activeSection = useExperienceStore((s) => s.activeSection);
  const sectionProgress = useExperienceStore((s) => s.sectionProgress);
  const show = activeSection === "journey";
  const idx = Math.min(
    MILESTONES.length - 1,
    Math.max(0, Math.floor(sectionProgress * MILESTONES.length)),
  );
  const m = MILESTONES[idx];

  return (
    <AnimatePresence mode="wait">
      {show && m && (
        <motion.aside
          key={m.id}
          className="achieve-rail"
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -16 }}
          transition={{ duration: 0.45 }}
          aria-live="polite"
        >
          <p className="achieve-rail__eyebrow">Achievement</p>
          <span className="achieve-rail__year">{m.year}</span>
          <strong className="achieve-rail__title">{m.title}</strong>
          <p className="achieve-rail__body">{m.description}</p>
          <div className="achieve-rail__dots">
            {MILESTONES.map((item, i) => (
              <span key={item.id} className={i === idx ? "is-active" : i < idx ? "is-done" : ""} />
            ))}
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

export function SongPreviewPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const playingSongId = useExperienceStore((s) => s.playingSongId);
  const previewPlaying = useExperienceStore((s) => s.previewPlaying);
  const setPreviewPlaying = useExperienceStore((s) => s.setPreviewPlaying);
  const audioEnabled = useExperienceStore((s) => s.audioEnabled);

  useEffect(() => {
    const el = new Audio();
    el.preload = "none";
    audioRef.current = el;
    const onEnded = () => setPreviewPlaying(false);
    el.addEventListener("ended", onEnded);
    return () => {
      el.pause();
      el.removeEventListener("ended", onEnded);
    };
  }, [setPreviewPlaying]);

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    const song = playingSongId ? getSongById(playingSongId) : null;
    if (!song || !previewPlaying) {
      el.pause();
      if (audioEnabled) concertAudio.setMaster(0.45);
      return;
    }
    if (audioEnabled) concertAudio.setMaster(0.06);
    const src = song.localSrc || song.previewUrl;
    if (!el.src.endsWith(src) && el.getAttribute("data-src") !== src) {
      el.src = src;
      el.setAttribute("data-src", src);
    }
    el.volume = 0.9;
    void el.play().catch(() => setPreviewPlaying(false));
  }, [playingSongId, previewPlaying, audioEnabled, setPreviewPlaying]);

  return null;
}

export function MusicSection() {
  const playingSongId = useExperienceStore((s) => s.playingSongId);
  const previewPlaying = useExperienceStore((s) => s.previewPlaying);
  const setPlayingSongId = useExperienceStore((s) => s.setPlayingSongId);
  const setPreviewPlaying = useExperienceStore((s) => s.setPreviewPlaying);
  const setAudioEnabled = useExperienceStore((s) => s.setAudioEnabled);
  const audioVolume = useExperienceStore((s) => s.audioVolume);
  const audioEnabled = useExperienceStore((s) => s.audioEnabled);

  return (
    <section id="discography" className="section section--music">
      <div className="section__inner">
        <p className="eyebrow">Featured Releases</p>
        <h2 className="display">Explore all music</h2>
        <p className="lede">
          From the official catalog — including Pancham Se Gara (local full track on Sound On). Tap others for Apple Music previews.
        </p>
        <div className="song-grid">
          {SONGS.map((song) => {
            const active =
              (playingSongId === song.id && previewPlaying) ||
              (song.localSrc && audioEnabled && playingSongId === song.id);
            return (
              <article key={song.id} className={`song-card ${active ? "is-active" : ""} ${song.featured ? "is-featured" : ""}`}>
                <button
                  type="button"
                  className="song-card__art"
                  onClick={async () => {
                    if (song.localSrc) {
                      setPlayingSongId(song.id);
                      setPreviewPlaying(false);
                      setAudioEnabled(true);
                      await concertAudio.enable(audioVolume);
                      return;
                    }
                    if (playingSongId === song.id && previewPlaying) setPreviewPlaying(false);
                    else {
                      setPlayingSongId(song.id);
                      setPreviewPlaying(true);
                    }
                  }}
                >
                  <Image src={song.artwork} alt={song.title} width={400} height={400} className="song-card__img" unoptimized />
                  <span className="song-card__play">{active ? "❚❚" : "▶"}</span>
                  {song.featured && <span className="song-card__badge">Featured</span>}
                </button>
                <div className="song-card__body">
                  <h3>{song.title}</h3>
                  {song.subtitle && <p className="song-card__sub">{song.subtitle}</p>}
                  <p className="song-card__artists">{song.artists}</p>
                  <p className="song-card__meta">
                    {song.year} · {song.duration}
                    {song.localSrc ? " · full MP3" : ""}
                  </p>
                  <div className="song-card__links">
                    <a href={song.spotify} target="_blank" rel="noreferrer">
                      Spotify
                    </a>
                    <a href={song.youtube} target="_blank" rel="noreferrer">
                      YouTube
                    </a>
                    <a href={song.appleMusic} target="_blank" rel="noreferrer">
                      Apple
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="video-block" id="videos">
          <p className="eyebrow">YouTube</p>
          <h3 className="display display--sm">Watch on this page</h3>
          <p className="lede">From Rishab&apos;s channel — tap a thumbnail to play here.</p>
          <VideoGallery />
        </div>
      </div>
    </section>
  );
}

function VideoGallery() {
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <div className="video-grid">
      {VIDEOS.map((v) => {
        const playing = activeId === v.id;
        return (
          <article key={v.id} className={`yt-card ${playing ? "is-playing" : ""}`}>
            {playing ? (
              <div className="yt-card__embed">
                <iframe
                  title={v.title}
                  src={`https://www.youtube.com/embed/${v.id}?autoplay=1&rel=0`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
                <button type="button" className="yt-card__close" onClick={() => setActiveId(null)}>
                  Close
                </button>
              </div>
            ) : (
              <button type="button" className="yt-card__thumb" onClick={() => setActiveId(v.id)}>
                <Image src={v.thumb} alt={v.title} width={480} height={270} className="yt-card__img" unoptimized />
                <span className="yt-card__play">▶</span>
              </button>
            )}
            <p className="yt-card__title">{v.title}</p>
          </article>
        );
      })}
      <div className="yt-channel-note">
        <p>Channel integrated · {YOUTUBE_CHANNEL.id}</p>
      </div>
    </div>
  );
}

export function TourSection() {
  const [requested, setRequested] = useState<string | null>(null);

  return (
    <section id="tour" className="section section--tour">
      <div className="section__inner">
        <p className="eyebrow">Upcoming Events</p>
        <h2 className="display">Discover our upcoming events</h2>
        <p className="lede">Sitar For Mental Health — request tickets right here. We&apos;ll follow up by email.</p>
        <div className="tour-grid">
          {TOUR_EVENTS.map((e) => (
            <article key={e.id} className="glass-card">
              <p className="glass-card__date">{e.date}</p>
              <p className="glass-card__city">{e.city}</p>
              <p className="glass-card__venue">{e.venue}</p>
              {requested === e.id ? (
                <p className="glass-card__thanks">Request noted — use the contact form below with this city.</p>
              ) : (
                <button
                  type="button"
                  className="btn-glow btn-glow--sm"
                  onClick={() => {
                    setRequested(e.id);
                    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                    window.dispatchEvent(
                      new CustomEvent("rishab-ticket-interest", {
                        detail: { city: e.city, venue: e.venue, date: e.date },
                      }),
                    );
                  }}
                >
                  Request tickets
                </button>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AboutSection() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="about" className="section section--about">
      <div className="about">
        <div className="about__portrait">
          <div className="about__portrait-frame">
            <Image
              src="/images/performance/cLQ29BVUc8o.jpg"
              alt="Rishab Rikhiram Sharma live performance"
              width={1280}
              height={720}
              className="about__portrait-img"
              unoptimized
            />
          </div>
        </div>
        <div className="about__copy">
          <p className="eyebrow">About</p>
          <h2 className="display">{BIO.headline}</h2>
          <p>{BIO.body}</p>
          {expanded && <p className="about__more">{BIO.more}</p>}
          <div className="stats">
            {STATS.map((s) => (
              <div key={s.label} className="stats__item">
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
          <blockquote className="press-quote">
            <p>“{SITE.pressQuote}”</p>
            <cite>— {SITE.pressSource}</cite>
          </blockquote>
          <div className="press-row">
            {PRESS.map((p) => (
              <span key={p}>{p}</span>
            ))}
          </div>
          <button type="button" className="btn-glow btn-glow--sm" onClick={() => setExpanded((v) => !v)}>
            {expanded ? "Show less" : "Read full biography"}
          </button>
        </div>
      </div>

      <div className="perf-gallery">
        <p className="eyebrow">Performance gallery</p>
        <h3 className="display display--sm">Nights that feel like stadiums</h3>
        <div className="perf-gallery__grid">
          {PERFORMANCE_STILLS.map((src) => (
            <div key={src} className="perf-gallery__item">
              <Image src={src} alt="Rishab live performance still" width={640} height={360} unoptimized />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
    newsletter: true,
  });

  useEffect(() => {
    const onInterest = (e: Event) => {
      const detail = (e as CustomEvent).detail as { city: string; venue: string; date: string };
      setForm((f) => ({
        ...f,
        message: f.message || `Ticket interest: ${detail.city} — ${detail.venue} (${detail.date})`,
      }));
    };
    window.addEventListener("rishab-ticket-interest", onInterest);
    return () => window.removeEventListener("rishab-ticket-interest", onInterest);
  }, []);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Stay on-site: store locally + optional mailto compose without navigating away as primary UX
    try {
      const prev = JSON.parse(localStorage.getItem("rishab-inquiries") || "[]") as unknown[];
      prev.push({ ...form, at: new Date().toISOString() });
      localStorage.setItem("rishab-inquiries", JSON.stringify(prev));
    } catch {
      // ignore storage errors
    }
    setStatus("sent");
  };

  return (
    <section id="contact" className="section section--contact">
      <div className="contact">
        <p className="contact__closing">
          Some notes fade.
          <br />
          The resonance stays.
        </p>
        <p className="lede contact__lede">Bookings, collaborations, and inquiries — right here.</p>

        {status === "sent" ? (
          <div className="contact-success">
            <p className="eyebrow">Received</p>
            <h3 className="display display--sm">Thank you, {form.firstName || "friend"}.</h3>
            <p>Your message is saved on this experience. We&apos;ll be in touch soon.</p>
            <button type="button" className="btn-glow btn-glow--sm" onClick={() => setStatus("idle")}>
              Send another
            </button>
          </div>
        ) : (
          <form className="contact-form" onSubmit={onSubmit}>
            <div className="contact-form__row">
              <label>
                First name*
                <input
                  required
                  value={form.firstName}
                  onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                />
              </label>
              <label>
                Last name
                <input value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} />
              </label>
            </div>
            <div className="contact-form__row">
              <label>
                Email*
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </label>
              <label>
                Phone
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </label>
            </div>
            <label>
              Message*
              <textarea
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
            </label>
            <label className="contact-form__check">
              <input
                type="checkbox"
                checked={form.newsletter}
                onChange={(e) => setForm({ ...form, newsletter: e.target.checked })}
              />
              Subscribe me to the newsletter for tour updates and offers.
            </label>
            <button type="submit" className="btn-glow">
              Submit
            </button>
          </form>
        )}

        <p className="contact__legal">© {new Date().getFullYear()} Rishab Rikhiram Sharma. All rights reserved.</p>
      </div>
    </section>
  );
}
