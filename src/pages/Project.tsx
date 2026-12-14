import { Link, useParams } from "react-router-dom";
import { getProject, projects } from "@/data/projects";
import { layouts } from "@/data/project-blocks";
import ProjectBlock from "@/components/project/ProjectBlock";
import usePageTitle from "@/hooks/use-page-title";
import NotFound from "./NotFound";

/** Link back to the project list on /portfolio. */
const AllProjects = ({ className }: { className?: string }) => (
  <Link to="/portfolio#work" className={`label inline-flex items-center gap-2 transition-colors ${className ?? ""}`}>
    <span aria-hidden="true">←</span> All projects
  </Link>
);

const Project = () => {
  const { slug } = useParams();
  const project = getProject(slug);
  usePageTitle(project?.title);

  if (!project) return <NotFound />;

  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];
  const pad = (n: number) => String(n).padStart(2, "0");
  const { hero, blocks } = layouts[project.slug] ?? { blocks: [] };
  // Without a hero, the first block (e.g. the marquee title) opens the page above the intro.
  const [first, ...others] = blocks;
  const rest = hero ? blocks : others;

  return (
    <article>
      {hero ? (
        <header className="relative flex min-h-[85vh] items-end overflow-hidden bg-ink">
          <img
            src={hero.image.src}
            alt={hero.image.alt}
            style={{ objectPosition: hero.position }}
            className="absolute inset-0 size-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/10" />
          <AllProjects className="absolute left-0 top-0 z-10 px-page pt-6 text-white/85 hover:text-white" />
          <div className="relative px-page pb-12 pt-32 text-white md:pb-16">
            <p className="label text-white/80">
              Project {pad(index + 1)} / {pad(projects.length)}
            </p>
            <h1 className="mt-5 max-w-[16ch] font-serif text-[clamp(2.75rem,6.5vw,6.5rem)] font-light leading-[0.98] tracking-[-0.02em]">
              {hero.heading}
            </h1>
            <p className="mt-6 max-w-[62ch] font-sans text-base leading-relaxed text-white/85 md:text-lg">
              {project.description}
            </p>
          </div>
        </header>
      ) : (
        <>
          <header className="flex flex-col gap-4 px-page pb-6 pt-6">
            <AllProjects className="text-muted-ink hover:text-ink" />
            <p className="label text-accent-ink">
              Project {pad(index + 1)} / {pad(projects.length)}
            </p>
            <h1 className="sr-only">{project.title}</h1>
          </header>
          {first && <ProjectBlock block={first} />}
        </>
      )}

      <section
        className={`grid gap-10 px-page py-10 md:py-14 ${hero ? "" : "border-b border-line md:grid-cols-[1fr_minmax(0,860px)]"}`}
      >
        <dl className={hero ? "grid gap-6 sm:grid-cols-3" : "flex flex-col gap-6"}>
          {project.meta.map((item) => (
            <div key={item.label} className="flex flex-col gap-1.5">
              <dt className="label">{item.label}</dt>
              <dd className="font-sans text-[17px] font-medium">
                {item.href ? (
                  <a href={item.href} target="_blank" rel="noreferrer" className="hover:text-accent-ink">
                    {item.value}
                  </a>
                ) : (
                  item.value
                )}
              </dd>
            </div>
          ))}
        </dl>
        {!hero && (
          <p className="font-sans text-[clamp(1.125rem,1.67vw,1.5rem)] leading-[1.38] tracking-[-0.01em]">
            {project.description}
          </p>
        )}
      </section>

      <div className="flex flex-col gap-16 pb-20 md:gap-28 md:pb-28">
        {rest.map((block, i) => (
          <section key={i} aria-label={`${project.title} — part ${i + 1}`}>
            <ProjectBlock block={block} />
          </section>
        ))}
      </div>

      <nav aria-label="Projects" className="border-t border-line px-page pt-8">
        <AllProjects className="text-muted-ink hover:text-ink" />
      </nav>

      <Link
        to={`/portfolio/work/${next.slug}`}
        className="group block px-page pb-20 pt-10 md:pb-[120px] md:pt-14"
      >
        <p className="label">Next project</p>
        <div className="mt-4 flex items-center justify-between gap-6">
          <span className="font-serif text-[clamp(3rem,8.3vw,7.5rem)] font-light italic leading-none tracking-[-0.02em] transition-colors group-hover:text-accent-ink">
            {next.title}
          </span>
          <span
            aria-hidden="true"
            className="font-mono text-[clamp(2.5rem,5vw,4.5rem)] text-accent transition-transform group-hover:translate-x-2"
          >
            →
          </span>
        </div>
      </Link>
    </article>
  );
};

export default Project;
