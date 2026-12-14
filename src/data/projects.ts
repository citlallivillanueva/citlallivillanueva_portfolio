import knit1 from "@/assets/work/knit-1.jpg";
import knit2 from "@/assets/work/knit-2.jpg";
import knit3 from "@/assets/work/knit-3.jpg";
import knit4 from "@/assets/work/knit-4.jpg";
import styling1 from "@/assets/work/styling-1.jpg";
import styling2 from "@/assets/work/styling-2.jpg";
import styling3 from "@/assets/work/styling-3.jpg";
import styling4 from "@/assets/work/styling-4.jpg";
import easteam1 from "@/assets/work/easteam-1.jpg";
import easteam2 from "@/assets/work/easteam-2.jpg";
import easteam3 from "@/assets/work/easteam-3.jpg";
import easteam4 from "@/assets/work/easteam-4.jpg";
import haus1 from "@/assets/work/haus-1.jpg";
import haus2 from "@/assets/work/haus-2.jpg";
import haus3 from "@/assets/work/haus-3.jpg";
import haus4 from "@/assets/work/haus-4.jpg";

/** "full" spans the whole width at its natural ratio; "half" images are shown in pairs. */
export type GalleryImage = {
  src: string;
  alt: string;
  layout: "full" | "half";
};

export type ProjectMeta = { label: string; value: string; href?: string };

export type Project = {
  slug: string;
  title: string;
  /** Short label under the card on the home page, e.g. "Creator". */
  cardLabel: string;
  cover: string;
  /** CSS object-position for the card crop; defaults to center. */
  coverPosition?: string;
  coverAlt: string;
  meta: ProjectMeta[];
  description: string;
  galleryCaption: string;
  gallery: GalleryImage[];
};

export const projects: Project[] = [
  {
    slug: "knittedbycitlalli",
    title: "KnittedbyCitlalli",
    cardLabel: "Creator",
    cover: knit1,
    coverPosition: "45% center",
    coverAlt: "Model wearing a hand-knitted cream balaclava with black dots",
    meta: [
      { label: "Role", value: "Creator" },
      { label: "Project", value: "Knitwear label" },
      {
        label: "Instagram",
        value: "@knittedbycitlalli",
        href: "https://instagram.com/knittedbycitlalli",
      },
    ],
    description:
      "KnittedbyCitlalli started as a way for me to slow down and create something tangible with my own two hands. There’s something so special about the rhythm of knitting—watching a single strand of yarn transform into a piece that someone will actually wear and keep. For me, it’s not just about making clothes; it’s about creating those ‘favorite’ pieces in your closet that feel like a second skin.",
    galleryCaption: "KnittedbyCitlalli — handmade pieces",
    gallery: [
      { src: knit1, alt: "Model in a dotted knitted balaclava sitting on a white bed", layout: "full" },
      { src: knit2, alt: "Profile of a model in a pale blue knitted hood at night", layout: "half" },
      { src: knit3, alt: "Model in a pale blue knitted hood and glasses at night", layout: "half" },
      { src: knit4, alt: "Model in a dotted knitted balaclava and white tights", layout: "full" },
    ],
  },
  {
    slug: "styling-assistant",
    title: "Styling Assistant",
    cardLabel: "Edgar López",
    cover: styling1,
    coverAlt: "Photographer shooting a model in a long brown coat in a white studio",
    meta: [
      { label: "Role", value: "Styling Assistant" },
      { label: "Project", value: "Stylist Edgar López" },
      { label: "Focus", value: "Styling & sample traffic" },
    ],
    description:
      "Styling is as much about organization as it is about aesthetics. I bring a high-energy, hands-on approach to every project—whether that means managing complex sample traffic or pinning a garment to perfection under tight deadlines. I’m a firm believer in being the person who anticipates what’s needed before it’s asked for.",
    galleryCaption: "Styling Assistant — on set",
    gallery: [
      { src: styling1, alt: "Photographer shooting a model in a long brown coat", layout: "half" },
      { src: styling2, alt: "Model in a belted trench coat against a white wall", layout: "half" },
      { src: styling3, alt: "Model in a suede jacket and mini skirt", layout: "half" },
      { src: styling4, alt: "Detail of an embellished satin skirt", layout: "half" },
    ],
  },
  {
    slug: "easteam",
    title: "EASTEAM",
    cardLabel: "Executive Assistant",
    cover: easteam2,
    coverAlt: "Models in hair and makeup backstage",
    meta: [
      { label: "Role", value: "Executive Assistant" },
      { label: "Project", value: "EASTEAM" },
      { label: "Campaign", value: "Halloween Campaign 2024" },
    ],
    description:
      "At EASTEAM, I stepped into the role of Executive Assistant to help drive team efficiency from the inside out, working closely with the founder and designer. From overseeing schedules to managing critical project tasks, I served as the central point of contact to ensure everything ran smoothly.",
    galleryCaption: "EASTEAM — behind the scenes",
    gallery: [
      { src: easteam1, alt: "Shoes and accessories laid out for a shoot", layout: "full" },
      { src: easteam2, alt: "Models in hair and makeup backstage", layout: "half" },
      { src: easteam3, alt: "Model in a white faux-fur look", layout: "half" },
      { src: easteam4, alt: "Product listing draft with four looks", layout: "full" },
    ],
  },
  {
    slug: "haus-incubator",
    title: "HAUS Incubator",
    cardLabel: "Fashion Week Intern",
    cover: haus1,
    coverAlt: "Colourful shoe samples on a concrete floor",
    meta: [
      { label: "Role", value: "Fashion Week Intern" },
      { label: "Project", value: "HAUS Incubator showroom" },
      { label: "Focus", value: "Samples & appointments" },
    ],
    description:
      "My internship at the HAUS Incubator showroom was a deep dive into the business side of fashion. During the peak of Fashion Week, I was responsible for everything from sample tracking and collection maintenance to assisting with high-stakes appointments.",
    galleryCaption: "HAUS Incubator — Fashion Week",
    gallery: [
      { src: haus1, alt: "Colourful shoe samples on a concrete floor", layout: "half" },
      { src: haus2, alt: "Model with angel wings in the showroom", layout: "half" },
      { src: haus3, alt: "HAUS branded coffee cup", layout: "half" },
      { src: haus4, alt: "Lookbooks and printed materials on a table", layout: "half" },
    ],
  },
];

export const getProject = (slug: string | undefined) => projects.find((p) => p.slug === slug);

export const contact = {
  email: "citlallivillanuevav@gmail.com",
  linkedin: "https://www.linkedin.com/in/citlalli-villanueva",
  instagram: "https://instagram.com/knittedbycitlalli",
};
