import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import type { Media } from "@/data/project-blocks";

const Arrow = ({ dir, onClick }: { dir: "prev" | "next"; onClick: () => void }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={dir === "prev" ? "Previous images" : "Next images"}
    className={`absolute top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center bg-paper/90 font-mono text-lg text-ink transition-colors hover:bg-ink hover:text-paper ${
      dir === "prev" ? "left-3 md:left-5" : "right-3 md:right-5"
    }`}
  >
    {dir === "prev" ? "←" : "→"}
  </button>
);

/** Horizontal reel of tall images that you can drag or move with the arrows. */
export const Carousel = ({ images, fit = "cover" }: { images: Media[]; fit?: "cover" | "contain" }) => {
  const [ref, api] = useEmblaCarousel({ loop: true, align: "start", dragFree: true });
  return (
    <div className="relative">
      <div ref={ref} className="overflow-hidden">
        <div className="flex gap-2 md:gap-3">
          {images.map((image) =>
            fit === "contain" ? (
              <div
                key={image.src}
                className="grid aspect-[5/4] w-[70vw] shrink-0 place-items-center overflow-hidden bg-white md:w-[30vw]"
              >
                <img src={image.src} alt={image.alt} loading="lazy" draggable={false} className="size-full object-contain" />
              </div>
            ) : (
              <img
                key={image.src}
                src={image.src}
                alt={image.alt}
                loading="lazy"
                draggable={false}
                className="h-[62vh] w-auto max-w-none shrink-0 select-none object-cover md:h-[78vh]"
              />
            ),
          )}
        </div>
      </div>
      <Arrow dir="prev" onClick={() => api?.scrollPrev()} />
      <Arrow dir="next" onClick={() => api?.scrollNext()} />
    </div>
  );
};

/** Full-width slideshow, one image at a time, advancing on its own. */
export const Slideshow = ({ images }: { images: Media[] }) => {
  const [ref, api] = useEmblaCarousel({ loop: true });
  const [index, setIndex] = useState(0);
  const onSelect = useCallback(() => api && setIndex(api.selectedScrollSnap()), [api]);

  useEffect(() => {
    if (!api) return;
    api.on("select", onSelect);
    const timer = window.setInterval(() => api.scrollNext(), 5000);
    return () => {
      api.off("select", onSelect);
      window.clearInterval(timer);
    };
  }, [api, onSelect]);

  return (
    <div className="relative bg-ink">
      <div ref={ref} className="overflow-hidden">
        <div className="flex">
          {images.map((image) => (
            <img
              key={image.src}
              src={image.src}
              alt={image.alt}
              draggable={false}
              className="h-[70vh] w-full shrink-0 select-none object-cover md:h-[92vh]"
            />
          ))}
        </div>
      </div>
      <Arrow dir="prev" onClick={() => api?.scrollPrev()} />
      <Arrow dir="next" onClick={() => api?.scrollNext()} />
      <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-2">
        {images.map((image, i) => (
          <button
            key={image.src}
            type="button"
            aria-label={`Show image ${i + 1}`}
            onClick={() => api?.scrollTo(i)}
            className={`size-2.5 rounded-full transition-colors ${i === index ? "bg-white" : "bg-white/40"}`}
          />
        ))}
      </div>
    </div>
  );
};
