import { Link } from "react-router-dom";
import whoIAmPhoto from "@/assets/work/who-i-am.jpg";
import { contact } from "@/data/projects";
import usePageTitle from "@/hooks/use-page-title";

const About = () => {
  usePageTitle("Who I Am");
  return (
    <>
      <header className="px-page pb-12 pt-8 md:pb-16 md:pt-10">
        <p className="label text-accent-ink">Profile</p>
        <h1 className="display-xl mt-5">Who I Am</h1>
      </header>

      <section className="grid gap-10 border-t border-line px-page pb-20 pt-10 md:grid-cols-[1fr_minmax(0,560px)] md:gap-16 md:pb-[120px] md:pt-12">
        <div className="flex flex-col gap-6">
          <p className="font-serif text-[clamp(1.75rem,2.8vw,2.5rem)] font-light italic leading-[1.12]">
            Fashion is a business of many moving parts, and I’ve spent my career learning how to master all of
            them.
          </p>
          <p className="max-w-[62ch] font-sans text-[17px] leading-relaxed md:text-lg">
            From my roots in Business and Technologies of Fashion at CUNY to the fast-paced energy of NYFW
            showrooms, I’ve developed a toolkit that blends meticulous styling with strategic marketing and PR.
            I’m just as comfortable pinning a garment to perfection on-set as I am analyzing engagement metrics
            for a global campaign.
          </p>
          <p className="max-w-[62ch] font-sans text-[17px] leading-relaxed md:text-lg">
            Beyond the hustle of production, I’m a passionate advocate for slow fashion—a love I channel into my
            knitwear project,{" "}
            <a
              href={contact.instagram}
              target="_blank"
              rel="noreferrer"
              className="font-semibold underline-offset-4 hover:text-accent-ink hover:underline"
            >
              @knittedbycitlalli
            </a>
            . I thrive in environments where creativity meets strategy, and I’m currently looking for my next
            full-time challenge in styling, marketing, or event production.
          </p>
        </div>
        <img
          src={whoIAmPhoto}
          alt="Portrait of Citlalli Villanueva in a pinstripe blazer"
          className="aspect-[4/5] w-full object-cover md:row-start-1 md:col-start-2"
        />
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
