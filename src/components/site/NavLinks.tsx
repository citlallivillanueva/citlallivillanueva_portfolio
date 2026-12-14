import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { useActiveSection, type Section } from "@/hooks/use-active-section";

const links: { label: string; to: string; section?: Section }[] = [
  { label: "Home", to: "/" },
  { label: "Work", to: "/portfolio#work", section: "work" },
  { label: "Who I Am", to: "/portfolio/about", section: "who" },
  { label: "Contact", to: "/portfolio/about#contact", section: "contact" },
];

type NavLinksProps = {
  className?: string;
  linkClassName?: string;
  onNavigate?: () => void;
};

/** Shared by the desktop nav and the mobile menu. The section you are in shows in dark ink, the rest in grey. */
const NavLinks = ({ className, linkClassName, onNavigate }: NavLinksProps) => {
  const active = useActiveSection();
  return (
    <ul className={className}>
      {links.map((link) => {
        const current = !!link.section && link.section === active;
        return (
          <li key={link.label}>
            <Link
              to={link.to}
              onClick={onNavigate}
              aria-current={current ? "location" : undefined}
              className={cn(
                "transition-colors duration-300 hover:text-ink",
                current ? "font-medium text-ink" : "text-muted-ink",
                linkClassName,
              )}
            >
              {link.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
};

export default NavLinks;
