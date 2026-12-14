import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import usePageTitle from "@/hooks/use-page-title";
import knitImg from "@/assets/work/knit-1.jpg";

const INSTAGRAM = "https://instagram.com/knittedbycitlalli";

/** Placeholder for the KnittedbyCitlalli shop until the real store is built. */
const Shop = () => {
  usePageTitle("Shop — KnittedbyCitlalli");
  return (
    <div className="presentation min-h-screen bg-background text-foreground">
      <nav className="px-8 md:px-16 py-8 flex justify-between items-center">
        <Link
          to="/"
          className="inline-flex items-center gap-3 font-sans text-xs tracking-[0.3em] uppercase hover:text-taupe transition-colors duration-500"
        >
          <ArrowLeft size={16} strokeWidth={1.5} />
          <span className="sm:hidden">Home</span>
          <span className="hidden sm:inline">Citlalli Villanueva</span>
        </Link>
        <Link
          to="/portfolio"
          className="font-sans text-xs tracking-[0.3em] uppercase hover:text-taupe transition-colors duration-500"
        >
          Portfolio
        </Link>
      </nav>

      <main className="px-8 md:px-16 lg:px-32 max-w-7xl mx-auto py-12 md:py-20 grid md:grid-cols-2 gap-12 md:gap-20 items-center">
        <div className="overflow-hidden bg-border aspect-[4/5] opacity-0 animate-fade-in">
          <img
            src={knitImg}
            alt="Model in a dotted hand-knitted balaclava sitting on a white bed"
            className="size-full object-cover"
          />
        </div>
        <div className="space-y-6">
          <p
            className="font-sans text-xs uppercase tracking-[0.3em] text-muted-foreground opacity-0 animate-fade-in"
            style={{ animationDelay: "0.2s" }}
          >
            Shop · Coming soon
          </p>
          <h1
            className="font-serif text-5xl md:text-7xl font-light tracking-tight opacity-0 animate-fade-in"
            style={{ animationDelay: "0.4s" }}
          >
            KnittedbyCitlalli
          </h1>
          <p
            className="font-sans text-base md:text-lg text-foreground/60 font-light leading-relaxed max-w-md opacity-0 animate-fade-in"
            style={{ animationDelay: "0.6s" }}
          >
            Hand-knitted pieces made slowly, one at a time. The shop opens soon. Until then, follow along on Instagram
            for new pieces and drops.
          </p>
          <a
            href={INSTAGRAM}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 border border-foreground px-8 py-4 font-sans text-xs tracking-[0.3em] uppercase hover:bg-foreground hover:text-background transition-colors duration-500 opacity-0 animate-fade-in"
            style={{ animationDelay: "0.8s" }}
          >
            Follow on Instagram <ArrowUpRight size={16} strokeWidth={1.5} />
          </a>
        </div>
      </main>
    </div>
  );
};

export default Shop;
