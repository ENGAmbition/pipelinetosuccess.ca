import Link from "next/link";
import { NAV_LINKS, type SiteLink } from "@/content/links";
import { Logo } from "./Logo";

interface NavProps {
  links?: SiteLink[];
  /** What goes at the end instead of "Sign in". */
  children?: React.ReactNode;
}

const HOME_LABEL = "Pipeline to Success home page";

export function Nav({ links = NAV_LINKS, children }: NavProps) {
  return (
    <nav className="nav" aria-label="Main">
      <Link
        className="home"
        href="/"
        aria-label={HOME_LABEL}
        title={HOME_LABEL}
      >
        <Logo />
      </Link>
      <div>
        {links.map(({ label, href }) => (
          <Link key={href} href={href}>
            {label}
          </Link>
        ))}
        {children ?? (
          <Link className="button small" href="/auth/signin">
            Sign in
          </Link>
        )}
      </div>
    </nav>
  );
}
