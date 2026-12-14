import { Link, useParams } from "react-router-dom";
import { getProject, projects, type GalleryImage } from "@/data/projects";
import usePageTitle from "@/hooks/use-page-title";
import NotFound from "./NotFound";

/** Groups consecutive "half" images into pairs; "full" images stand alone. */
const toRows = (images: GalleryImage[]) => {
  const rows: GalleryImage[][] = [];
  for (const image of images) {
    const last = rows[rows.length - 1];
    if (image.layout === "half" && last?.length === 1 && last[0].layout === "half") {
      last.push(image);
    } else {
      rows.push([image]);
    }
  }
  return rows;
};

const Project = () => {
  const { slug } = useParams();
  const project = getProject(slug);
  usePageTitle(project?.title);

  if (!project) return <NotFound />;

  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <article>
      <header className="px-page pb-12 pt-8 md:pb-16 md:pt-10">
        <p className="label text-accent-ink">
          Project {pad(index + 1)} / {pad(projects.length)}
        </p>
        <h1 className="display-xl mt-5 break-words">{project.title}</h1>
      </header>

      <section className="grid gap-10 border-t border-line px-page pb-16 pt-10 md:grid-cols-[1fr_minmax(0,860px)] md:pb-24 md:pt-12">
        <dl className="flex flex-col gap-6">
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
        <p className="font-sans text-[clamp(1.125rem,1.67vw,1.5rem)] leading-[1.38] tracking-[-0.01em]">
          {project.description}
        </p>
      </section>

      <section aria-label="Gallery" className="flex flex-col gap-4 px-page pb-6 md:gap-6">
        {toRows(project.gallery).map((row, i) =>
          row.length === 1 && row[0].layout === "full" ? (
            <img key={i} src={row[0].src} alt={row[0].alt} loading="lazy" className="h-auto w-full" />
          ) : (
            <div key={i} className="grid gap-4 md:grid-cols-2 md:gap-6">
              {row.map((image) => (
                <img
                  key={image.src}
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover"
                />
              ))}
            </div>
          ),
        )}
        <div className="label flex justify-between">
          <p>{project.galleryCaption}</p>
          <p>{project.gallery.length} images</p>
        </div>
      </section>

      <Link
        to={`/portfolio/work/${next.slug}`}
        className="group block border-t border-line px-page pb-20 pt-16 md:pb-[120px] md:pt-24"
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
