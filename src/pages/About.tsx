import aboutPhoto from "@/assets/work/about.jpg";
import usePageTitle from "@/hooks/use-page-title";

const experience = [
  { role: "Creator", where: "KnittedbyCitlalli" },
  { role: "Styling Assistant", where: "Stylist Edgar López" },
  { role: "Executive Assistant", where: "EASTEAM" },
  { role: "Fashion Week Intern", where: "HAUS Incubator" },
];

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
            From my roots in Business and Technologies of Fashion at CUNY to the fast-paced energy of NYFW
            showrooms, I’ve developed a toolkit that blends meticulous styling with strategic marketing and PR.
            I’m just as comfortable pinning a garment to perfection on-set as I am analyzing engagement metrics
            for a global campaign.
          </p>
          <p className="font-sans text-[17px] leading-normal">
            Beyond the hustle of production, I’m a passionate advocate for slow fashion—a love I channel into my
            knitwear project, @knittedbycitlalli. I’m currently looking for my next full-time challenge in
            styling, marketing, or event production.
          </p>
        </div>
      </section>

      <section className="px-page pb-20 md:pb-[120px]">
        <div className="label flex justify-between pb-6">
          <h2>(Experience)</h2>
          <p>({String(experience.length).padStart(2, "0")})</p>
        </div>
        <ol>
          {experience.map((item, i) => (
            <li
              key={item.role}
              className="flex flex-col gap-2 border-t border-line py-6 md:flex-row md:items-center md:justify-between"
            >
              <div className="flex items-center gap-6 md:gap-10">
                <span className="label">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-serif text-[clamp(2rem,3.6vw,3.25rem)] font-light leading-tight tracking-[-0.01em]">
                  {item.role}
                </span>
              </div>
              <span className="pl-12 font-sans text-[17px] text-muted-ink md:pl-0">{item.where}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="flex flex-col gap-3 border-t border-line px-page pb-20 pt-8 md:flex-row md:items-center md:justify-between md:pb-[120px]">
        <h2 className="label">(Education)</h2>
        <p className="font-sans text-xl font-medium">Business and Technologies of Fashion — CUNY</p>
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
