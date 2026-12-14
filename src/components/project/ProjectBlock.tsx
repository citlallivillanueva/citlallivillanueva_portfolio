import type { Block } from "@/data/project-blocks";
import AutoVideo from "./AutoVideo";
import { Carousel, Slideshow } from "./Carousel";

const masonryCols: Record<number, string> = {
  2: "columns-1 sm:columns-2",
  3: "columns-2 md:columns-3",
  4: "columns-2 md:columns-4",
  5: "columns-2 md:columns-4 lg:columns-5",
};

/** Renders one section of a project page. Full-bleed blocks ignore the page padding. */
const ProjectBlock = ({ block }: { block: Block }) => {
  switch (block.type) {
    case "marquee":
      return (
        <div className="overflow-hidden border-b border-line py-8 md:py-12" aria-label={block.text}>
          <div className="marquee-track flex w-max" aria-hidden="true">
            {[0, 1].map((copy) => (
              <span
                key={copy}
                className="whitespace-nowrap pr-[0.4em] font-serif text-[clamp(3rem,9vw,8rem)] font-light italic leading-none"
              >
                {block.text} * {block.text} * {block.text} *&nbsp;
              </span>
            ))}
          </div>
        </div>
      );

    case "text":
      return <p className="px-page font-sans text-lg leading-relaxed">{block.text}</p>;

    case "masonry":
      return (
        <div className={`${masonryCols[block.columns]} gap-2 px-page md:gap-3 [&>*]:mb-2 md:[&>*]:mb-3`}>
          {block.images.map((image) => (
            <img
              key={image.src}
              src={image.src}
              alt={image.alt}
              loading="lazy"
              className="block w-full break-inside-avoid"
            />
          ))}
        </div>
      );

    case "carousel":
      return <Carousel images={block.images} fit={block.fit} />;

    case "slideshow":
      return <Slideshow images={block.images} />;

    case "video":
      return (
        <div className="px-page">
          <AutoVideo video={block.video} className="mx-auto max-w-[1200px]" />
        </div>
      );

    case "headingVideo":
      return (
        <div className="grid items-center gap-8 px-page md:grid-cols-[1fr_minmax(0,380px)] md:gap-16">
          <h2 className="font-serif text-[clamp(2.5rem,5.5vw,5rem)] font-light italic leading-[1.05] tracking-[-0.01em]">
            {block.heading.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>
          <AutoVideo video={block.video} className="mx-auto max-w-[380px]" />
        </div>
      );

    case "videoCollage":
      return block.variant === "side" ? (
        <div className="grid gap-2 px-page md:grid-cols-[2fr_1fr] md:gap-3">
          <div className="flex flex-col gap-2 md:gap-3">
            <AutoVideo video={block.video} />
            <img src={block.images[0].src} alt={block.images[0].alt} loading="lazy" className="w-full" />
          </div>
          <img
            src={block.images[1].src}
            alt={block.images[1].alt}
            loading="lazy"
            className="w-full md:sticky md:top-24 md:self-start"
          />
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-2 px-page md:grid-cols-[1fr_minmax(0,460px)_1fr] md:items-center md:gap-6">
          <img
            src={block.images[0].src}
            alt={block.images[0].alt}
            loading="lazy"
            className="w-full md:self-start"
          />
          <AutoVideo video={block.video} className="col-span-2 row-start-1 md:col-span-1 md:row-auto" />
          <img
            src={block.images[1].src}
            alt={block.images[1].alt}
            loading="lazy"
            className="w-full md:self-end"
          />
        </div>
      );

    case "videoOnImage":
      return (
        <div className="relative grid place-items-center overflow-hidden px-page py-16 md:py-28">
          <img
            src={block.image.src}
            alt=""
            loading="lazy"
            className="absolute inset-0 size-full object-cover"
          />
          <AutoVideo video={block.video} className="relative max-w-[900px] shadow-2xl" />
        </div>
      );

    case "row":
      return (
        <div className="grid gap-2 px-page sm:grid-cols-3 md:gap-3">
          {block.images.map((image) => (
            <img key={image.src} src={image.src} alt={image.alt} loading="lazy" className="w-full" />
          ))}
        </div>
      );
  }
};

export default ProjectBlock;
