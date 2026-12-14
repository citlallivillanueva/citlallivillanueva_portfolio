import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronDown } from "lucide-react";

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        const scrolled = window.scrollY;
        const hero = heroRef.current;
        const opacity = Math.max(0, 1 - scrolled / 600);
        hero.style.opacity = opacity.toString();
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section 
      id="hero" 
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-background pt-32 pb-16 md:pt-36"
      ref={heroRef}
    >
      <div className="text-center z-10 px-8 max-w-7xl mx-auto">
        <div className="mb-16 space-y-4">
          <h1 className="font-serif text-7xl md:text-9xl lg:text-[12rem] font-light leading-none tracking-tight text-foreground opacity-0 animate-fade-in">
            Citlalli
          </h1>
          <h1 className="font-serif text-7xl md:text-9xl lg:text-[12rem] font-light leading-none tracking-tight text-foreground opacity-0 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Villanueva
          </h1>
        </div>
        
        <p 
          className="font-sans text-xs md:text-sm text-muted-foreground font-normal tracking-[0.4em] uppercase mb-8 opacity-0 animate-fade-in"
          style={{ animationDelay: '0.4s' }}
        >
          Fashion Business & Creative Technologies
        </p>
        
        <p 
          className="font-sans text-base md:text-lg text-foreground/60 font-light max-w-2xl mx-auto leading-relaxed mb-20 opacity-0 animate-fade-in"
          style={{ animationDelay: '0.6s' }}
        >
          Bridging creative vision with strategic foresight. Specializing in Trend Forecasting, Styling, and Brand Strategy. Based in NYC.
        </p>
        
        <div
          className="flex flex-col items-center justify-center gap-4 mb-16 opacity-0 animate-fade-in"
          style={{ animationDelay: '0.7s' }}
        >
        <Link
          to="/portfolio"
          className="inline-flex w-64 items-center justify-center gap-3 border border-foreground px-8 py-4 font-sans text-xs tracking-[0.3em] uppercase text-foreground hover:bg-foreground hover:text-background transition-colors duration-500"
        >
          View portfolio <ArrowRight size={16} strokeWidth={1.5} />
        </Link>
        <Link
          to="/shop"
          className="inline-flex w-64 items-center justify-center gap-3 border border-foreground bg-foreground px-8 py-4 font-sans text-xs tracking-[0.3em] uppercase text-background hover:bg-transparent hover:text-foreground transition-colors duration-500"
        >
          Shop <ArrowRight size={16} strokeWidth={1.5} />
        </Link>
        </div>

        <div 
          className="flex items-center justify-center gap-3 text-muted-foreground opacity-0 animate-fade-in"
          style={{ animationDelay: '0.8s' }}
        >
          <ChevronDown size={20} className="animate-float" />
          <span className="text-xs tracking-[0.3em] uppercase">Explore</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
