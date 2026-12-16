import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Instagram } from "lucide-react";
import usePageTitle from "@/hooks/use-page-title";
import portrait from "@/assets/work/who-i-am.jpg";
import { contact } from "@/data/projects";

/** Brand marks lucide does not ship, drawn at the same 24px grid. */
const TikTok = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5 2.59 2.59 0 0 1-2.59-2.59 2.59 2.59 0 0 1 3.37-2.47V9.68a5.73 5.73 0 0 0-.78-.05A5.69 5.69 0 0 0 4.17 15.3 5.69 5.69 0 0 0 9.86 21a5.69 5.69 0 0 0 5.69-5.69V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3a4.3 4.3 0 0 1-3.25-1.48Z" />
  </svg>
);

type LinkItem = { label: string; note: string; href: string; internal?: boolean; primary?: boolean };

// Same buttons as the old Linktree: the Depop shop and Pinterest.
const LINKS: LinkItem[] = [
  { label: "Shop on Depop", note: "Hand knit pieces available now", href: "https://depop.com/knittedbycitlalli", primary: true },
  { label: "Pinterest", note: "Moodboards & inspiration", href: "https://pin.it/5osVFBwCY" },
];

const SOCIALS: { label: string; href: string; icon: ReactNode }[] = [
  { label: "Instagram", href: contact.instagram, icon: <Instagram size={18} strokeWidth={1.5} /> },
  { label: "TikTok", href: "https://tiktok.com/@knittedbycitlalli", icon: <TikTok /> },
];

const rowClass = (primary?: boolean) =>
  [
    "group flex w-full items-center justify-between gap-4 border px-6 py-5 text-left transition-colors duration-500",
    primary
      ? "border-foreground bg-foreground text-background hover:bg-transparent hover:text-foreground"
      : "border-foreground/80 text-foreground hover:bg-foreground hover:text-background",
  ].join(" ");

const RowContent = ({ item }: { item: LinkItem }) => (
  <>
    <span>
      <span className="block font-sans text-xs uppercase tracking-[0.3em]">{item.label}</span>
      <span className="mt-1.5 block font-sans text-sm font-light opacity-70">{item.note}</span>
    </span>
    <ArrowUpRight
      size={18}
      strokeWidth={1.5}
      className="shrink-0 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
    />
  </>
);

/** Bio-link page (Linktree replacement) at /links. */
const Links = () => {
  usePageTitle("Links");

  return (
    <main className="min-h-svh bg-background px-6 py-14 md:py-20">
      <div className="mx-auto flex max-w-md flex-col items-center text-center">
        <img
          src={portrait}
          alt="Citlalli Villanueva"
          className="h-28 w-28 rounded-full object-cover object-[50%_35%] opacity-0 animate-fade-in"
        />

        <h1
          className="mt-8 font-serif text-5xl font-light leading-none tracking-tight text-foreground opacity-0 animate-fade-in"
          style={{ animationDelay: "0.1s" }}
        >
          Citlalli Villanueva
        </h1>
        <p
          className="mt-4 font-sans text-xs uppercase tracking-[0.3em] text-muted-foreground opacity-0 animate-fade-in"
          style={{ animationDelay: "0.2s" }}
        >
          @knittedbycitlalli
        </p>
        <p
          className="mt-4 font-sans text-base font-light text-foreground/60 opacity-0 animate-fade-in"
          style={{ animationDelay: "0.3s" }}
        >
          Hand knit products from NYC.
        </p>

        <ul className="mt-10 flex w-full flex-col gap-3">
          {LINKS.map((item, i) => (
            <li
              key={item.label}
              className="opacity-0 animate-fade-in"
              style={{ animationDelay: `${0.4 + i * 0.08}s` }}
            >
              {item.internal ? (
                <Link to={item.href} className={rowClass(item.primary)}>
                  <RowContent item={item} />
                </Link>
              ) : (
                <a href={item.href} target="_blank" rel="noopener noreferrer" className={rowClass(item.primary)}>
                  <RowContent item={item} />
                </a>
              )}
            </li>
          ))}
        </ul>

        <nav
          aria-label="Social"
          className="mt-10 flex items-center gap-6 text-foreground opacity-0 animate-fade-in"
          style={{ animationDelay: "0.9s" }}
        >
          {SOCIALS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              aria-label={s.label}
              className="transition-colors duration-500 hover:text-taupe"
            >
              {s.icon}
            </a>
          ))}
        </nav>

        <Link
          to="/"
          className="mt-14 font-sans text-[10px] uppercase tracking-[0.3em] text-muted-foreground transition-colors duration-500 hover:text-foreground"
        >
          citlallivillanueva.com
        </Link>
      </div>
    </main>
  );
};

export default Links;
