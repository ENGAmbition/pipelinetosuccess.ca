export interface SiteLink {
  label: string;
  href: string;
}

export const NAV_LINKS: SiteLink[] = [
  { label: "Programs", href: "/#programs" },
  { label: "About", href: "/#about" },
  { label: "Team", href: "/#team" },
  { label: "Announcements", href: "/announcements" },
];

export const SOCIAL_LINKS: SiteLink[] = [
  { label: "Instagram", href: "https://www.instagram.com/pipelineguelph" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/pipeline-to-success",
  },
  { label: "YouTube", href: "https://www.youtube.com/@pipelineguelph" },
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61559885638318",
  },
  { label: "X", href: "https://x.com/pipelineguelph" },
  {
    label: "GryphLife",
    href: "https://gryphlife.uoguelph.ca/organization/pipeline",
  },
  { label: "Anki workshop", href: "https://vimeo.com/886927838/6ffa00fe48" },
];

export const PAGE_LINKS: SiteLink[] = [
  { label: "Announcements", href: "/announcements" },
  { label: "Privacy", href: "/privacy-policy" },
  { label: "Terms", href: "/terms-of-service" },
];
