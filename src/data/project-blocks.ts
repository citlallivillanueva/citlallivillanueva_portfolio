/**
 * Page layouts for each project, modelled on the original Squarespace portfolio:
 * a full-bleed hero, then large images in masonry grids, carousels, slideshows and
 * autoplaying videos. Media lives in src/assets/projects/<slug>/.
 */

const files = import.meta.glob<string>("../assets/projects/*/*.{jpg,mp4}", {
  eager: true,
  import: "default",
});

/** Resolves "easteam/05" or "easteam/halloween.mp4" to its built URL. */
const asset = (path: string) => {
  const key = `../assets/projects/${path.includes(".") ? path : `${path}.jpg`}`;
  const url = files[key];
  if (!url) throw new Error(`Missing project asset: ${key}`);
  return url;
};

export type Media = { src: string; alt: string };

export type Video = {
  src: string;
  poster: string;
  /** width / height */
  aspect: number;
  label: string;
};

export type Block =
  | { type: "marquee"; text: string }
  | { type: "text"; text: string }
  | { type: "masonry"; columns: 2 | 3 | 4 | 5; images: Media[] }
  | { type: "carousel"; images: Media[]; fit?: "cover" | "contain" }
  | { type: "slideshow"; images: Media[] }
  | { type: "video"; video: Video }
  | { type: "headingVideo"; heading: string[]; video: Video }
  | { type: "videoCollage"; video: Video; images: [Media, Media]; variant: "side" | "corners" }
  | { type: "videoOnImage"; image: Media; video: Video }
  | { type: "row"; images: Media[] };

export type ProjectHero = { image: Media; heading: string; position?: string };

export type ProjectLayout = { hero?: ProjectHero; blocks: Block[] };

const range = (slug: string, from: number, to: number, alt: (n: number) => string): Media[] =>
  Array.from({ length: to - from + 1 }, (_, i) => {
    const n = from + i;
    return { src: asset(`${slug}/${String(n).padStart(2, "0")}`), alt: alt(i + 1) };
  });

const video = (slug: string, name: string, aspect: number, label: string): Video => ({
  src: asset(`${slug}/${name}.mp4`),
  poster: asset(`${slug}/${name}-poster.jpg`),
  aspect,
  label,
});

const img = (slug: string, n: number, alt: string): Media => ({
  src: asset(`${slug}/${String(n).padStart(2, "0")}`),
  alt,
});

export const layouts: Record<string, ProjectLayout> = {
  knittedbycitlalli: {
    blocks: [
      { type: "marquee", text: "Creator of KnittedbyCitlalli" },
      {
        type: "slideshow",
        images: [
          img("knittedbycitlalli", 1, "Model in a dotted knitted balaclava sitting on a white bed"),
          img("knittedbycitlalli", 2, "Model in a dotted knitted balaclava pulling its tie"),
          img("knittedbycitlalli", 3, "Model in a pale blue knitted hood and glasses on a subway platform"),
          img("knittedbycitlalli", 4, "Profile of a model in a pale blue knitted hood on a subway platform"),
        ],
      },
    ],
  },
  "styling-assistant": {
    hero: {
      image: img("styling-assistant", 1, "Photographer shooting a model in a long brown coat in a white studio"),
      heading: "Styling Assistant for Stylist Edgar López",
    },
    blocks: [
      {
        type: "carousel",
        images: range("styling-assistant", 2, 5, (n) => `Studio look ${n} styled for Edgar López`),
      },
      { type: "video", video: video("styling-assistant", "fitting", 16 / 9, "Fitting in the studio") },
      {
        type: "videoCollage",
        variant: "side",
        video: video("styling-assistant", "on-set", 16 / 9, "On set"),
        images: [
          img("styling-assistant", 6, "Laptop showing the shoot's selects"),
          img("styling-assistant", 7, "Model in a suede jacket and mini skirt"),
        ],
      },
      {
        type: "videoCollage",
        variant: "corners",
        video: video("styling-assistant", "pinning", 9 / 16, "Pinning a garment on the model"),
        images: [
          img("styling-assistant", 8, "Detail of an embellished satin skirt"),
          img("styling-assistant", 9, "Model in a belted camel coat and grey trousers"),
        ],
      },
      {
        type: "videoOnImage",
        image: img("styling-assistant", 10, "Black honeycomb texture"),
        video: video("styling-assistant", "detail", 1656 / 1080, "Garment detail"),
      },
    ],
  },
  easteam: {
    hero: {
      image: img("easteam", 1, "Line-up of models in the EASTEAM collection"),
      heading: "Executive Assistant — EASTEAM",
      position: "center top",
    },
    blocks: [
      {
        type: "masonry",
        columns: 5,
        images: range("easteam", 2, 23, (n) => `EASTEAM Fashion Week, behind the scenes ${n}`),
      },
      {
        type: "headingVideo",
        heading: ["Behind the Scenes", "— Halloween Campaign 2024"],
        video: video("easteam", "halloween", 9 / 16, "Halloween Campaign 2024, behind the scenes"),
      },
      {
        type: "carousel",
        images: range("easteam", 24, 31, (n) => `EASTEAM Halloween Campaign 2024, look ${n}`),
      },
      {
        type: "row",
        images: range("easteam", 32, 34, (n) => `EASTEAM Instagram post from the Halloween campaign ${n}`),
      },
    ],
  },
  "haus-incubator": {
    hero: {
      image: img("haus-incubator", 1, "Colourful shoe samples on a concrete floor"),
      heading: "Fashion Week Intern — HAUS Incubator",
    },
    blocks: [
      {
        type: "masonry",
        columns: 2,
        images: range("haus-incubator", 2, 8, (n) => `HAUS Incubator showroom during Fashion Week ${n}`),
      },
      {
        type: "carousel",
        fit: "contain",
        images: [
          "Coldframe",
          "Dubié",
          "Résumé",
          "AVN",
          "naya rea",
          "Brand logo on black",
          "Opéra Sport",
        ].map((name, i) => img("haus-incubator", 9 + i, `${name} logo`)),
      },
    ],
  },
};
