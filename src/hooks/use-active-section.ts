import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

/** Which nav item the visitor is on, so the portfolio nav can highlight it. */
export type Section = "work" | "who" | "contact" | null;

/** True when the element's top has passed the middle of the screen. */
const reached = (id: string) => {
  const el = document.getElementById(id);
  return !!el && el.getBoundingClientRect().top < window.innerHeight / 2;
};

export const useActiveSection = (): Section => {
  const { pathname } = useLocation();
  const [section, setSection] = useState<Section>(null);

  useEffect(() => {
    const update = () => {
      if (pathname.startsWith("/portfolio/work")) setSection("work");
      else if (pathname === "/portfolio/about") setSection(reached("contact") ? "contact" : "who");
      else if (pathname === "/portfolio") setSection(reached("work") ? "work" : null);
      else setSection(null);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  return section;
};
