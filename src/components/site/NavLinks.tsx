import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

const links = [
  { label: "Work", to: "/#work" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/about#contact" },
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
