import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

const links = [
  { label: "Home", to: "/" },
  { label: "Work", to: "/portfolio#work" },
  { label: "Who I Am", to: "/portfolio/about" },
  { label: "Contact", to: "/portfolio/about#contact" },
];

type NavLinksProps = {
  className?: string;
  linkClassName?: string;
  onNavigate?: () => void;
};

/** Shared by the desktop nav and the mobile menu. */
const NavLinks = ({ className, linkClassName, onNavigate }: NavLinksProps) => (
  <ul className={className}>
    {links.map((link) => (
      <li key={link.label}>
        <Link
          to={link.to}
          onClick={onNavigate}
          className={cn("transition-colors hover:text-accent-ink", linkClassName)}
        >
          {link.label}
        </Link>
      </li>
    ))}
  </ul>
);

export default NavLinks;
