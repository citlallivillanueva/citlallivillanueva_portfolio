import { Link } from "react-router-dom";
import aboutPhoto from "@/assets/work/about.jpg";
import usePageTitle from "@/hooks/use-page-title";

const About = () => {
  usePageTitle("About");
  return (
    <>
      <header className="px-page pb-12 pt-8 md:pb-16 md:pt-10">
        <p className="label text-accent-ink">About</p>
        <h1 className="display-xl mt-5">Who I Am</h1>
      </header>

      <section className="grid gap-10 border-t border-line px-page pb-20 pt-10 md:grid-cols-[minmax(0,495px)_1fr] md:gap-6 md:pb-[120px] md:pt-12">
        <img
          src={aboutPhoto}
          alt="Citlalli Villanueva in a long belted brown coat"
          className="aspect-[3/4] w-full object-cover"
        />
        <div className="flex flex-col gap-6 md:pl-9">
          <p className="font-serif text-[clamp(1.75rem,2.8vw,2.5rem)] font-light italic leading-[1.12]">
            Fashion is a business of many moving parts, and I’ve spent my career learning how to master all of
            them.
          </p>
          <p className="font-sans text-[17px] leading-normal">
            Beyond the hustle of production, I’m a passionate advocate for slow fashion—a love I channel into my
            knitwear project, @knittedbycitlalli. I’m currently looking for my next full-time challenge in
            styling, marketing, or event production.
          </p>
        </div>
      </section>

      <section className="flex flex-col gap-3 border-t border-line px-page pb-20 pt-8 md:flex-row md:items-center md:justify-between md:pb-[120px]">
        <h2 className="label">(Experience)</h2>
        <Link
          to="/#experience"
          className="group inline-flex items-center gap-3 font-sans text-xl font-medium transition-colors hover:text-accent-ink"
        >
          Full experience, education and skills
          <span aria-hidden="true" className="font-mono transition-transform group-hover:translate-x-1">
            →
          </span>
        </Link>
      </section>

      <section id="contact" className="scroll-mt-24 border-t border-line px-page pb-2 pt-8">
        <h2 className="label text-accent-ink">Contact</h2>
        <p className="mt-4 max-w-[1000px] font-serif text-[clamp(2.25rem,4.45vw,4rem)] font-light italic leading-[1.05] tracking-[-0.01em]">
          For any questions or inquiries, feel free to reach out.
        </p>
      </section>
    </>
  );
};

export default About;
