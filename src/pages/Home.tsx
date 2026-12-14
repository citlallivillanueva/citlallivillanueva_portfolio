import { projects } from "@/data/projects";
import ProjectCard from "@/components/site/ProjectCard";
import CursorGallery from "@/components/site/CursorGallery";
import usePageTitle from "@/hooks/use-page-title";

const Home = () => {
  usePageTitle();
  return (
    <>
      <section className="px-page pb-12 pt-4 md:pb-[72px] md:pt-6">
        <h1 className="display-xl opacity-0 animate-fade-in" style={{ animationDelay: "0.2s" }}>
          Citlalli Villanueva
        </h1>
        <div
          className="label mt-7 flex flex-col gap-2 text-ink opacity-0 animate-fade-in md:flex-row md:justify-between"
          style={{ animationDelay: "0.4s" }}
        >
          <p>Fashion business &amp; creative technologies</p>
          <p>Styling — Production — Marketing &amp; PR</p>
          <a href="#work" className="hidden text-accent-ink md:block">
            Scroll ↓
          </a>
        </div>
      </section>

      <section
        className="grid gap-6 border-t border-line px-page pb-20 pt-12 opacity-0 animate-fade-in md:grid-cols-[1fr_minmax(0,880px)] md:pb-[120px] md:pt-[72px]"
        style={{ animationDelay: "0.6s" }}
      >
        <p className="label">(Summary)</p>
        <p className="font-sans text-[clamp(1.25rem,1.95vw,1.75rem)] leading-[1.32] tracking-[-0.01em]">
          My background is a mix of creative energy and operational grit. Through internships at places like
          HAUS Incubator and EASTEAM, I’ve developed a toolkit that blends executive-level organization with a
          deep understanding of fashion production.
        </p>
      </section>

      <section
        id="work"
        className="scroll-mt-24 px-page pb-24 opacity-0 animate-fade-in md:pb-[140px]"
        style={{ animationDelay: "0.8s" }}
      >
        <div className="flex items-end justify-between pb-7">
          <h2 className="font-serif text-[clamp(2.5rem,3.9vw,3.5rem)] font-light italic leading-none">
            Selected Work
          </h2>
          <p className="label">({String(projects.length).padStart(2, "0")})</p>
        </div>
        <div className="grid gap-x-6 gap-y-14 md:grid-cols-2 md:gap-y-20">
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      </section>

      <CursorGallery />
    </>
  );
};

export default Home;
