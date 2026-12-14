import { useEffect, useMemo, useRef, useState, type PointerEvent } from "react";
import { Link } from "react-router-dom";
import { projects } from "@/data/projects";

type Photo = { src: string; alt: string; title: string; slug: string };
type Spawn = Photo & { id: number; x: number; y: number };

/** Distance in px the cursor travels before the next photo appears. */
const STEP = 90;
/** Minimum time in ms between two photos, so fast mouse moves don't flood the box. */
const MIN_GAP_MS = 220;
/** How many photos stay on screen at once. */
const MAX_VISIBLE = 7;
/** Interval for the automatic slideshow on touch screens. */
const AUTO_MS = 900;

/** Photos from every project, interleaved so consecutive images come from different projects. */
const usePhotos = (): Photo[] =>
  useMemo(() => {
    const longest = Math.max(...projects.map((p) => p.gallery.length));
    const list: Photo[] = [];
    for (let i = 0; i < longest; i++) {
      for (const p of projects) {
        const img = p.gallery[i];
        if (img) list.push({ src: img.src, alt: img.alt, title: p.title, slug: p.slug });
      }
    }
    return list;
  }, []);

/**
 * Gallery where moving the cursor leaves a trail of project photos.
 * On touch screens the photos appear on their own, and a tap adds one where you touched.
 */
const CursorGallery = () => {
  const photos = usePhotos();
  const area = useRef<HTMLDivElement>(null);
  const next = useRef(0);
  const last = useRef<{ x: number; y: number } | null>(null);
  const lastTime = useRef(0);
  const [trail, setTrail] = useState<Spawn[]>([]);
  const [touch, setTouch] = useState(false);

  const spawn = (x: number, y: number) => {
    const photo = photos[next.current % photos.length];
    next.current += 1;
    setTrail((t) => [...t.slice(-(MAX_VISIBLE - 1)), { ...photo, id: next.current, x, y }]);
  };

  // Touch screens (no hover): play the photos automatically while the section is visible.
  useEffect(() => {
    const coarse = window.matchMedia("(hover: none)").matches;
    setTouch(coarse);
    if (!coarse || !area.current) return;
    let timer: number | undefined;
    const el = area.current;
    const observer = new IntersectionObserver(([entry]) => {
      window.clearInterval(timer);
      if (!entry.isIntersecting) return;
      timer = window.setInterval(() => {
        const { width, height } = el.getBoundingClientRect();
        spawn(width * (0.25 + Math.random() * 0.5), height * (0.25 + Math.random() * 0.5));
      }, AUTO_MS);
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
    // spawn only reads refs and stable photos
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const position = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    const p = position(e);
    const far = !last.current || Math.hypot(p.x - last.current.x, p.y - last.current.y) > STEP;
    if (far && e.timeStamp - lastTime.current >= MIN_GAP_MS) {
      last.current = p;
      lastTime.current = e.timeStamp;
      spawn(p.x, p.y);
    }
  };

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "touch") return;
    // A tap on a photo opens its project instead of adding another photo.
    if (e.target instanceof Element && e.target.closest("a")) return;
    const p = position(e);
    spawn(p.x, p.y);
  };

  const current = trail[trail.length - 1];

  return (
    <section id="gallery" className="scroll-mt-14 border-t border-line px-page pb-24 pt-6 md:pb-[140px] md:pt-6">
      <div className="flex items-end justify-between pb-4">
        <h2 className="font-serif text-[clamp(2.5rem,3.9vw,3.5rem)] font-light italic leading-none">Gallery</h2>
        <p className="label">{touch ? "(Tap a photo to open it)" : "(Move your cursor · click to open)"}</p>
      </div>

      <div
        ref={area}
        onPointerMove={onMove}
        onPointerDown={onDown}
        onPointerLeave={() => (last.current = null)}
        className="relative h-[calc(100svh-10rem)] min-h-[480px] overflow-hidden border border-line bg-paper"
        aria-label="Photo gallery: move the cursor over this area to reveal photos from the projects, click a photo to open its project"
        role="group"
      >
        {trail.length === 0 && (
          <p className="pointer-events-none absolute inset-0 flex items-center justify-center font-serif text-[clamp(1.5rem,3vw,2.5rem)] font-light italic text-muted-ink">
            {touch ? "Tap to reveal the work" : "Move here to reveal the work"}
          </p>
        )}
        {trail.map((s, i) => {
          const latest = i === trail.length - 1;
          return (
            <Link
              key={s.id}
              to={`/portfolio/work/${s.slug}`}
              draggable={false}
              aria-label={`Open ${s.title}`}
              tabIndex={latest ? 0 : -1}
              className="cursor-gallery-img absolute block w-[48vw] max-w-[360px] -translate-x-1/2 -translate-y-1/2 select-none shadow-sm md:w-[27vw]"
              style={{ left: s.x, top: s.y, zIndex: i }}
            >
              <img src={s.src} alt="" draggable={false} className="h-full w-full object-cover" />
            </Link>
          );
        })}
        {current && (
          <Link
            to={`/portfolio/work/${current.slug}`}
            className="label absolute bottom-4 left-4 z-50 bg-paper/90 px-2 py-1 text-ink hover:text-accent-ink"
          >
            {current.title} →
          </Link>
        )}
      </div>
    </section>
  );
};

export default CursorGallery;
