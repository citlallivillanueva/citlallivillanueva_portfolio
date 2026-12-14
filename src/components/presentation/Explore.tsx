import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import portfolioImg from "@/assets/work/styling-2.jpg";
import knitImg from "@/assets/work/knit-1.jpg";

type Tile = {
  eyebrow: string;
  title: string;
  text: string;
  image: string;
  alt: string;
  cta: string;
  to?: string;
  href?: string;
};

/**
 * Doors from the presentation into the rest of the site. The shop tile points to
 * Instagram until the shop exists; then give it a `to` route like "/shop".
 */
const tiles: Tile[] = [
  {
    eyebrow: "01 — Portfolio",
    title: "Selected Work",
    text: "Styling, production and Fashion Week projects, with full galleries.",
    image: portfolioImg,
    alt: "Model in a belted trench coat against a white wall",
    cta: "View portfolio",
    to: "/portfolio",
  },
  {
    eyebrow: "02 — Shop · Coming soon",
    title: "KnittedbyCitlalli",
    text: "Hand-knitted pieces made slowly, one at a time. The shop opens soon.",
    image: knitImg,
    alt: "Model in a dotted hand-knitted balaclava sitting on a white bed",
    cta: "Follow on Instagram",
    href: "https://instagram.com/knittedbycitlalli",
  },
];

const TileBody = ({ tile }: { tile: Tile }) => (
  <>
    <div className="overflow-hidden bg-border aspect-[4/5]">
      <img
        src={tile.image}
        alt={tile.alt}
        loading="lazy"
        className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      />
    </div>
    <div className="mt-6 space-y-3">
      <p className="font-sans text-xs uppercase tracking-[0.3em] text-muted-foreground">{tile.eyebrow}</p>
      <h3 className="font-serif text-4xl md:text-5xl font-light tracking-tight text-foreground">{tile.title}</h3>
      <p className="font-sans text-base text-foreground/60 font-light leading-relaxed max-w-md">{tile.text}</p>
      <span className="inline-flex items-center gap-3 pt-2 font-sans text-xs uppercase tracking-[0.3em] text-foreground group-hover:text-taupe transition-colors duration-500">
        {tile.cta}
        {tile.to ? <ArrowRight size={16} strokeWidth={1.5} /> : <ArrowUpRight size={16} strokeWidth={1.5} />}
      </span>
    </div>
  </>
);

const Explore = () => (
  <section id="explore" className="py-20 md:py-28 bg-background">
    <div className="px-8 md:px-16 lg:px-32 max-w-7xl mx-auto">
      <div className="mb-12 md:mb-16">
        <h2 className="font-serif text-6xl md:text-8xl font-light tracking-tight text-foreground mb-4">Explore</h2>
        <div className="w-20 h-px bg-border mt-8" />
      </div>
      <div className="grid md:grid-cols-2 gap-16 md:gap-12">
        {tiles.map((tile) =>
          tile.to ? (
            <Link key={tile.title} to={tile.to} className="group block">
              <TileBody tile={tile} />
            </Link>
          ) : (
            <a key={tile.title} href={tile.href} target="_blank" rel="noopener noreferrer" className="group block">
              <TileBody tile={tile} />
            </a>
          ),
        )}
      </div>
    </div>
  </section>
);

export default Explore;
