export type Song = {
  id: string;
  title: string;
  subtitle?: string;
  artists: string;
  duration: string;
  year: string;
  color: string;
  artwork: string;
  previewUrl: string;
  spotify: string;
  youtube: string;
  appleMusic: string;
  localSrc?: string;
  featured?: boolean;
};

function dur(ms: number) {
  const m = Math.floor(ms / 60000);
  const s = Math.round((ms % 60000) / 1000)
    .toString()
    .padStart(2, "0");
  return `${m}:${s}`;
}

/** Featured releases + catalog aligned with rishabsharma.com / studio site */
export const SONGS: Song[] = [
  {
    id: "pancham-se-gara",
    title: "Pancham Se Gara",
    subtitle: "Raga Pancham Se Gara · Celebrating 100 Years of Ravi Shankar",
    artists: "Rishab Rikhiram Sharma",
    duration: dur(309603),
    year: "2020",
    color: "#C4784A",
    artwork:
      "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/6e/33/36/6e33369b-8e9d-9167-33d6-2f477f33729e/artwork.jpg/600x600bb.jpg",
    previewUrl:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview114/v4/41/7f/08/417f0895-33c3-c891-edbc-2e2295f502dd/mzaf_4177070376174080751.plus.aac.p.m4a",
    spotify: "https://open.spotify.com/search/Pancham%20Se%20Gara%20Rishab%20Rikhiram",
    youtube: "https://www.youtube.com/results?search_query=Pancham+Se+Gara+Rishab+Rikhiram+Sharma",
    appleMusic:
      "https://music.apple.com/us/album/raga-pancham-se-gara-celebrating-100-years-of-ravi-shankar/1522764642?i=1522764643",
    localSrc: "/audio/pancham-se-gara.mp3",
    featured: true,
  },
  {
    id: "tilak-kamod",
    title: "Tilak Kamod",
    subtitle: "Melodies and Remixes",
    artists: "Rishab Rikhiram Sharma",
    duration: dur(132049),
    year: "2021",
    color: "#D4A574",
    artwork:
      "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/15/52/98/1552989c-e70e-5a39-3d83-3cd0f1febe4d/artwork.jpg/600x600bb.jpg",
    previewUrl:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview124/v4/c7/fb/22/c7fb22cb-9e82-ba8a-667f-0db790f886f0/mzaf_6933171733563616062.plus.aac.p.m4a",
    spotify: "https://open.spotify.com/search/Tilak%20Kamod%20Rishab%20Rikhiram",
    youtube: "https://www.youtube.com/results?search_query=Tilak+Kamod+Rishab+Rikhiram+Sharma",
    appleMusic: "https://music.apple.com/us/album/tilak-kamod/1560855471?i=1560855472",
    featured: true,
  },
  {
    id: "tandavam",
    title: "Tandavam",
    subtitle: "Featured release · Melodies and Remixes",
    artists: "Rishab Rikhiram Sharma",
    duration: dur(161460),
    year: "2025",
    color: "#7EB8A8",
    artwork:
      "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/8a/5e/17/8a5e17d5-ecbc-0d0d-eb10-43b9c6296470/859753457070.jpg/600x600bb.jpg",
    previewUrl:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/7a/a5/53/7aa553fb-20c9-5219-16ba-a24db89121d4/mzaf_285337005348914379.plus.aac.p.m4a",
    spotify: "https://open.spotify.com/search/Tandavam%20Rishab%20Rikhiram",
    youtube: "https://www.youtube.com/results?search_query=Tandavam+Rishab+Rikhiram+Sharma",
    appleMusic: "https://music.apple.com/us/album/tandavam/1812638420?i=1812638429",
    featured: true,
  },
  {
    id: "tumhi",
    title: "Tumhi Dekho Naa (Sitar Lofi)",
    artists: "Rishab Rikhiram Sharma, Shankar Ehsaan Loy",
    duration: dur(125679),
    year: "2022",
    color: "#C4784A",
    artwork:
      "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/55/68/a7/5568a7ce-d4dc-c046-73c0-4d2acb1f2e9d/196589473776.jpg/600x600bb.jpg",
    previewUrl:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview122/v4/6f/75/2b/6f752b3b-112f-2113-bc42-7603c1903894/mzaf_1861963296440405074.plus.aac.p.m4a",
    spotify: "https://open.spotify.com/search/Tumhi%20Dekho%20Naa%20Sitar%20Lofi%20Rishab",
    youtube: "https://www.youtube.com/results?search_query=Tumhi+Dekho+Naa+Sitar+Lofi+Rishab",
    appleMusic: "https://music.apple.com/us/album/tumhi-dekho-naa-sitar-lofi/1645045243?i=1645045516",
  },
  {
    id: "shankara",
    title: "Shankara",
    artists: "Rishab Rikhiram Sharma",
    duration: dur(115125),
    year: "2024",
    color: "#7EB8A8",
    artwork:
      "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/d2/82/7e/d2827eb1-bca2-d96b-ec2f-3f35e5a138a8/198846300351.jpg/600x600bb.jpg",
    previewUrl:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/91/37/66/9137668b-bd3e-9f7a-b48f-ba19f7e31186/mzaf_4708235501302199571.plus.aac.p.m4a",
    spotify: "https://open.spotify.com/search/Shankara%20Rishab%20Rikhiram",
    youtube: "https://www.youtube.com/results?search_query=Shankara+Rishab+Rikhiram+Sharma",
    appleMusic: "https://music.apple.com/us/album/shankara/1767584830?i=1767585390",
  },
  {
    id: "kautilya",
    title: "Kautilya (The Echo Project)",
    artists: "Rishab Rikhiram Sharma, Naveen Kumar, Anuradha Pal",
    duration: dur(191063),
    year: "2023",
    color: "#D4A574",
    artwork:
      "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/af/66/97/af669734-5391-82b8-d756-199f0a0217b4/859776811125_cover.jpg/600x600bb.jpg",
    previewUrl:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/55/d4/c8/55d4c843-5f53-58b9-c59a-d3b1bc6b0643/mzaf_8633040844958363077.plus.aac.p.m4a",
    spotify: "https://open.spotify.com/search/Kautilya%20Echo%20Project%20Rishab",
    youtube: "https://www.youtube.com/results?search_query=Kautilya+Rishab+Rikhiram",
    appleMusic: "https://music.apple.com/us/album/kautilya-the-echo-project/1702995079?i=1702995087",
  },
  {
    id: "chanakya",
    title: "Chanakya",
    artists: "Rishab Rikhiram Sharma",
    duration: dur(163071),
    year: "2021",
    color: "#A65F32",
    artwork:
      "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/2a/5d/76/2a5d760e-4d11-2e81-b380-9acca4be324d/198000842888.jpg/600x600bb.jpg",
    previewUrl:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/a0/35/b2/a035b267-4d73-8f79-fdee-2843c0810207/mzaf_13645986223739215862.plus.aac.p.m4a",
    spotify: "https://open.spotify.com/search/Chanakya%20Rishab%20Rikhiram",
    youtube: "https://www.youtube.com/results?search_query=Chanakya+Rishab+Rikhiram+Sharma",
    appleMusic: "https://music.apple.com/us/album/chanakya/1580178175?i=1580178176",
  },
  {
    id: "raanjhana",
    title: "Raanjhana",
    artists: "Rishab Rikhiram Sharma",
    duration: dur(184111),
    year: "2021",
    color: "#9B7EBC",
    artwork:
      "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/36/c4/e8/36c4e8af-6eb6-3697-accc-6259e2e2e8a5/artwork.jpg/600x600bb.jpg",
    previewUrl:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/8e/b3/a6/8eb3a68f-55fd-1f48-4f3f-a6fe706cab16/mzaf_5978622958648734380.plus.aac.p.m4a",
    spotify: "https://open.spotify.com/search/Raanjhana%20Rishab%20Rikhiram",
    youtube: "https://www.youtube.com/results?search_query=Raanjhana+Rishab+Rikhiram+Sharma",
    appleMusic: "https://music.apple.com/us/album/raanjhana/1572630984?i=1572630987",
  },
];

export function getSongById(id: string) {
  return SONGS.find((s) => s.id === id) ?? null;
}
