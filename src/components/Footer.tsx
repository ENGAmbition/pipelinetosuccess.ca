import Link from "next/link";
import { PAGE_LINKS, SOCIAL_LINKS } from "@/content/links";

export function Footer() {
  return (
    <footer className="footer">
      <div className="row">
        {SOCIAL_LINKS.map(({ label, href }) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
      </div>
      <div className="row">
        {PAGE_LINKS.map(({ label, href }) => (
          <Link key={href} href={href}>
            {label}
          </Link>
        ))}
      </div>
    </footer>
  );
}
