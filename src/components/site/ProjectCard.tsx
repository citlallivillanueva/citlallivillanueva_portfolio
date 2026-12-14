import { Link } from "react-router-dom";
import type { Project } from "@/data/projects";

type ProjectCardProps = { project: Project; index: number };

const ProjectCard = ({ project, index }: ProjectCardProps) => (
  <Link to={`/portfolio/work/${project.slug}`} className="group block">
    <div className="relative aspect-[660/860] overflow-hidden bg-line">
      <img
        src={project.cover}
        alt={project.coverAlt}
        loading="lazy"
        style={{ objectPosition: project.coverPosition }}
        className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      />
      <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/25" />
      <span className="absolute bottom-6 left-6 font-mono text-[13px] uppercase tracking-[0.06em] text-white opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
        View project →
      </span>
    </div>
    <div className="mt-4 flex items-center justify-between gap-4">
      <h3 className="font-sans text-[17px] font-medium text-ink">{project.title}</h3>
      <p className="label text-right">
        {String(index + 1).padStart(2, "0")} — {project.cardLabel}
      </p>
    </div>
  </Link>
);

export default ProjectCard;
