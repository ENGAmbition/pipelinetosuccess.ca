export interface Program {
  name: string;
  text: string;
  label: string;
  href: string;
}

export interface Role {
  name: string;
  text: string;
}

export const PROGRAMS: Program[] = [
  {
    name: "MCAT",
    text: "Start MCAT prep early, with people who know the content or scored in the 90th percentile. It's $2 a session.",
    label: "See the sessions",
    href: "https://outlook.office365.com/calendar/published/334e6ba9dc4241819891f504a37fd0df@uoguelph.ca/0bc77d83ad244821a535d8b337589b3017848355439264485850/calendar.html",
  },
  {
    name: "Clinic",
    text: "Volunteer at a clinic in Guelph. You get trained, help out, and see what a normal day there looks like.",
    label: "Apply for a clinic",
    href: "https://forms.gle/J3UKwbb9aCTdyxDM9",
  },
  {
    name: "Research",
    text: "In first or second year? We'll help you find research in a department here, way earlier than most people do it.",
    label: "Apply for research",
    href: "https://forms.gle/FQSGmBqrso1DRoNK7",
  },
];

/** The one that's open when you get to the page. */
export const FIRST_PROGRAM = 1;

export const VALUES = ["Strive", "Create", "Serve"];

export const QUOTES = [
  {
    text: "I had my first day yesterday at the clinic and it was absolutely phenomenal.",
    from: "Jacob, volunteer",
  },
  {
    text: "They're a huge help around the clinic, and we absolutely love having them as part of our team.",
    from: "Jessica, on our volunteers",
  },
];

export const ROLES: Role[] = [
  {
    name: "Web and graphics",
    text: "Design the site, the posters and everything else people see.",
  },
  { name: "Social media", text: "Run our accounts and talk to people." },
  {
    name: "Academics",
    text: "Make workshops for physics, chem, math or biochem.",
  },
];

export const ROLE_FORM = "https://forms.gle/7VXzZwiS3NhdT2aj8";
export const MAILING_LIST = "https://forms.gle/JvBFeRmVgc8wSxVp6";
