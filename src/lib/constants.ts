export const COLORS = {
  background: "#06040F",
  copper: "#C4784A",
  bronze: "#A65F32",
  teal: "#7EB8A8",
  tealDeep: "#2A4A52",
  ivory: "#F3EEE6",
  ivoryMuted: "rgba(243, 238, 230, 0.7)",
  indigo: "#12102A",
  violet: "#3A2A55",
} as const;

export const SECTIONS = [
  { id: "hero", label: "Gate" },
  { id: "stage", label: "Stage" },
  { id: "music", label: "Music" },
  { id: "journey", label: "Journey" },
  { id: "craft", label: "Craft" },
  { id: "sky", label: "Sky" },
  { id: "tour", label: "Events" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof SECTIONS)[number]["id"];

/** Local featured track from artist library (Sound On) */
export const FEATURED_TRACK = {
  id: "pancham-se-gara",
  title: "Pancham Se Gara",
  artists: "Rishab Rikhiram Sharma",
  src: "/audio/pancham-se-gara.mp3",
} as const;

export const SITE = {
  tagline: "International Classical Sitarist & Composer",
  pressQuote:
    "His performances are spiritual journeys that transcend the boundaries of traditional classical music, touching the soul of every listener.",
  pressSource: "The Guardian",
  bookingEmail: "booking@rishabrikhiram.com",
} as const;
