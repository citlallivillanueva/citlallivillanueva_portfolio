import { useState } from "react";
import { Link } from "react-router-dom";
import { useScrollLock } from "@/hooks/use-scroll-lock";

const Navigation = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  useScrollLock(menuOpen);

  const scrollToSection = (id: string) => {
    setMenuOpen(false);
    // Wait a frame so the scroll lock is released before scrolling.
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }));
  };

  // "Who I Am" opens the portfolio bio page; the others scroll to sections on this page.
  const menuItems: { label: string; id?: string; to?: string }[] = [
    { label: "Work", id: "experience" },
    { label: "Who I Am", to: "/portfolio/about" },
    { label: "Contact", id: "contact" }
  ];

  return (
    <>
      {/* Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-8 md:px-16 py-8 flex justify-between items-center bg-background/60 backdrop-blur-sm">
        <button
          onClick={() => scrollToSection("hero")}
          className="font-sans text-xs tracking-[0.3em] uppercase hover:text-taupe transition-colors duration-500"
        >
          Citlalli Villanueva
        </button>
        <div className="flex items-center gap-8">
        <Link
          to="/portfolio"
          className="hidden md:inline font-sans text-xs tracking-[0.3em] uppercase hover:text-taupe transition-colors duration-500"
        >
          Portfolio
        </Link>
        <Link
          to="/shop"
          className="hidden md:inline font-sans text-xs tracking-[0.3em] uppercase hover:text-taupe transition-colors duration-500"
        >
          Shop
        </Link>
        <button 
          onClick={() => setMenuOpen(!menuOpen)}
          className="font-sans text-xs tracking-[0.3em] uppercase hover:text-taupe transition-colors duration-500 flex items-center gap-3"
          aria-label="Toggle menu"
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
        </div>
      </nav>

      {/* Full Screen Menu Overlay */}
      <div
        data-scroll-lock-allow
        aria-hidden={!menuOpen}
        className={`fixed inset-0 overflow-y-auto overscroll-contain bg-background z-40 flex justify-center transition-all duration-700 ${
          menuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <div className="my-auto text-center space-y-8 px-8 py-28">
          {menuItems.map((item, i) => {
            const className =
              "block font-serif text-6xl md:text-8xl lg:text-9xl font-light cursor-pointer hover:text-taupe transition-all duration-700 tracking-tight";
            const style = { animation: menuOpen ? `fadeInUp 0.8s ease-out ${i * 0.15}s both` : 'none' };
            return item.to ? (
              <Link key={item.label} to={item.to} className={className} style={style}>
                {item.label}
              </Link>
            ) : (
              <div key={item.label} onClick={() => scrollToSection(item.id!)} className={className} style={style}>
                {item.label}
              </div>
            );
          })}
          <Link
            to="/portfolio"
            className="block font-serif text-6xl md:text-8xl lg:text-9xl font-light italic hover:text-taupe transition-all duration-700 tracking-tight"
            style={{
              animation: menuOpen ? `fadeInUp 0.8s ease-out ${menuItems.length * 0.15}s both` : 'none'
            }}
          >
            Portfolio
          </Link>
          <Link
            to="/shop"
            className="block font-serif text-6xl md:text-8xl lg:text-9xl font-light italic hover:text-taupe transition-all duration-700 tracking-tight"
            style={{
              animation: menuOpen ? `fadeInUp 0.8s ease-out ${(menuItems.length + 1) * 0.15}s both` : 'none'
            }}
          >
            Shop
          </Link>
        </div>
      </div>
    </>
  );
};

export default Navigation;
