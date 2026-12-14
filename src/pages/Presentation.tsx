import { useEffect } from "react";
import Navigation from "@/components/presentation/Navigation";
import Hero from "@/components/presentation/Hero";
import Experience from "@/components/presentation/Experience";
import About from "@/components/presentation/About";
import Contact from "@/components/presentation/Contact";

/** The original one-page presentation (v1.0), kept as the site's landing page. */
const Presentation = () => {
  useEffect(() => {
    document.title = "Citlalli Villanueva | Fashion Stylist & Brand Strategist";
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="presentation min-h-screen overflow-x-hidden">
      <Navigation />
      <Hero />
      <Experience />
      <About />
      <Contact />
    </div>
  );
};

export default Presentation;
