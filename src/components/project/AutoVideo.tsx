import type { Video } from "@/data/project-blocks";

type AutoVideoProps = { video: Video; className?: string; fill?: boolean };

/** Muted, looping video that plays on its own, like the Squarespace video blocks. */
const AutoVideo = ({ video, className = "", fill = false }: AutoVideoProps) => (
  <video
    src={video.src}
    poster={video.poster}
    autoPlay
    muted
    loop
    playsInline
    preload="metadata"
    aria-label={video.label}
    style={fill ? undefined : { aspectRatio: video.aspect }}
    className={`block w-full bg-line object-cover ${fill ? "h-full" : ""} ${className}`}
  />
);

export default AutoVideo;
