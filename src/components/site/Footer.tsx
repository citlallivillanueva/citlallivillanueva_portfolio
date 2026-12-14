import { contact } from "@/data/projects";

const Footer = () => (
  <footer className="border-t border-line px-page pb-10 pt-16 md:pt-24">
    <p className="label">Get in touch</p>
    <a
      href={`mailto:${contact.email}`}
      className="mt-6 block break-words font-serif text-[clamp(1.375rem,6.1vw,5.5rem)] font-light leading-tight tracking-[-0.02em] text-ink transition-colors hover:text-accent-ink md:mt-10"
    >
      {contact.email}
    </a>
    <div className="mt-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
      <ul className="flex flex-wrap gap-x-8 gap-y-3 font-sans text-sm text-ink">
        <li>
          <a href={contact.linkedin} target="_blank" rel="noreferrer" className="hover:text-accent-ink">
            LinkedIn <span className="font-mono">↗</span>
          </a>
        </li>
        <li>
          <a href={contact.instagram} target="_blank" rel="noreferrer" className="hover:text-accent-ink">
            Instagram @knittedbycitlalli <span className="font-mono">↗</span>
          </a>
        </li>
      </ul>
      <p className="label">Manhattan, NY — © {new Date().getFullYear()} Citlalli Villanueva</p>
    </div>
  </footer>
);

export default Footer;
