export interface ProjectItem {
  slug: string;
  title: string;
  image?: string;
  date: string;
  summary: string;
  details: string[];
  tags: string[];
  github?: string;
  link?: string;
}

export const projects: ProjectItem[] = [
  {
    slug: "custom-petg-betaflight-fpv-racing-drone",
    title: "Custom PETG Betaflight FPV Racing Drone",
    image: "/images/icons/dronetransparent.png",
    date: "Summer '26",
    summary: "Custom PETG FPV racing drone using Betaflight.",
    details: ["Custom PETG Betaflight FPV racing drone project."],
    tags: ["PETG", "Betaflight", "FPV"],
  },
  {
    slug: "spotlight-java-swing-platformer",
    title: '"Spotlight" Java/Swing 2D Platformer',
    date: "TBD",
    image: "/images/icons/spotlightLogo.png",
    summary: "A 2D platformer made with Java and Swing.",
    details: ["A 2D platformer project using Java and Swing."],
    tags: ["Java", "Swing", "2D Platformer"],
  },
  {
    slug: "justastudyapp",
    title: "JustAStudyApp",
    date: "26'",
    image: "/images/icons/justAStudyAppLogo.png",
    summary: "A website built for the Western Board Games Club.",
    details: ["A 2D platformer project using Java and Swing."],
    tags: ["Java", "Swing", "2D Platformer"],
  },
  {
    slug: "western-boardgames",
    title: "Western Board Games Club Website",
    date: "TBD",
    image: "/images/icons/wbgLogoV3.png",
    summary: "A website built for the Western Board Games Club.",
    details: ["A 2D platformer project using Java and Swing."],
    tags: ["Java", "Swing", "2D Platformer"],
  }
  // Copy an object, update its fields and slug, then add it here for a new project.
  //commented out clicking on projects for now, will add back in later *****
];
