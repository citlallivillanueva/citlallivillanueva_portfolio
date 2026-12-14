import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import NavLinks from "./NavLinks";
import { useScrollLock } from "@/hooks/use-scroll-lock";

const Header = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => setOpen(false), [location.pathname, location.hash]);

  useScrollLock(open);

  return (
    <header className="sticky top-0 z-40 bg-paper/60 backdrop-blur-sm opacity-0 animate-fade-in">
      <div className="flex items-center justify-between px-page py-3 md:py-4">
        <Link to="/portfolio" className="font-sans text-[15px] font-semibold text-accent-ink">
          Citlalli Villanueva
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <NavLinks className="flex gap-9 font-sans text-sm text-ink" />
        </nav>

        <p className="label hidden md:block">New York, NY</p>

        <button
          type="button"
          className="label text-ink md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          data-scroll-lock-allow
          aria-label="Main"
          className="fixed inset-x-0 bottom-0 top-[48px] z-40 flex flex-col justify-between overflow-y-auto overscroll-contain bg-paper px-page pb-10 pt-8 md:hidden"
        >
          <NavLinks
            className="flex flex-col gap-4 font-serif text-6xl font-light text-ink"
            onNavigate={() => setOpen(false)}
          />
          <p className="label">New York, NY</p>
        </nav>
      )}
    </header>
  );
};

export default Header;
