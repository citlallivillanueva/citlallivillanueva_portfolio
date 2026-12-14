import { useEffect } from "react";

/**
 * Stops the page behind an open menu from scrolling.
 * Locks both <html> and <body> (some browsers scroll one, some the other)
 * and blocks touch scrolling, which iOS Safari still allows with overflow: hidden.
 */
export const useScrollLock = (locked: boolean) => {
  useEffect(() => {
    if (!locked) return;
    const { documentElement: html, body } = document;
    const previous = [html.style.overflow, body.style.overflow, body.style.overscrollBehavior];
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    body.style.overscrollBehavior = "none";
    const block = (e: TouchEvent) => {
      // Let a menu that is taller than the screen still scroll itself.
      if (!(e.target instanceof Element) || !e.target.closest("[data-scroll-lock-allow]")) e.preventDefault();
    };
    document.addEventListener("touchmove", block, { passive: false });
    return () => {
      [html.style.overflow, body.style.overflow, body.style.overscrollBehavior] = previous;
      document.removeEventListener("touchmove", block);
    };
  }, [locked]);
};
