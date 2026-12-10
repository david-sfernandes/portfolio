/** Personal info shown across the site (hero card, contact, footer). */
export const site = {
  name: "David Fernandes",
  email: "davisou.fer@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/david-sfernandes/",
    github: "https://github.com/david-sfernandes",
  },
} as const;

/** Section ids, in page order. Used by the header nav and scroll spy. */
export const sections = ["about", "services", "projects", "contact"] as const;
export type SectionId = (typeof sections)[number];
