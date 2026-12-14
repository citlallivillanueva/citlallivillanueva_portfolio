import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navigation from "@/components/presentation/Navigation";
import Hero from "@/components/presentation/Hero";
import Experience from "@/components/presentation/Experience";
import About from "@/components/presentation/About";
import Contact from "@/components/presentation/Contact";
import Explore from "@/components/presentation/Explore";

/** The original one-page presentation (v1.0), kept as the site's landing page. */
const Presentation = () => {
  const { hash } = useLocation();

  useEffect(() => {
    document.title = "Citlalli Villanueva | Fashion Stylist & Brand Strategist";
  }, []);

  // Links like /#experience (from the portfolio) land on that section.
  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null;
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [hash]);

  return (
    <div className="presentation min-h-screen overflow-x-hidden">
      <Navigation />
      <Hero />
      <Explore />
      <Experience />
      <About />
      <Contact />
    </div>
  );
};

export default Presentation;
