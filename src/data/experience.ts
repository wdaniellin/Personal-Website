export interface ExperienceItem {
  slug: string;
  title: string;
  role?: string;
  image?: string; // Public asset path, e.g. "/images/icons/company.png"
  date: string;
  summary: string;
  details: string[];
  tags: string[];
  github?: string;
  link?: string;
}

export const experience: ExperienceItem[] = [
  /* probably remove quite a few of these, not rlly experiences
  {
    slug: "we-bots-computer-vision",
    title: "WE-Bots",
    role: "Computer Vision Member",
    date: "TBD",
    summary: "Computer vision team member at WE-Bots.",
    details: ["Member of the WE-Bots computer vision team."],
    tags: ["Computer Vision"],
  },
  */
  /*
  {
    slug: "sunstang-solar-car-mechanical",
    title: "Sunstang Solar Car",
    role: "Mechanical Member",
    date: "TBD",
    summary: "Mechanical team member at Sunstang Solar Car.",
    details: ["Member of the Sunstang Solar Car mechanical team."],
    tags: ["Mechanical", "Solar Car"],
  },
  */
  /*
  {
    slug: "western-developers-society-full-stack",
    title: "Western Developer's Society",
    role: "Full-Stack Developer",
    date: "TBD",
    summary: "Full-stack developer with Western Developer's Society.",
    details: ["Full-stack development with Western Developer's Society."],
    tags: ["Full-Stack Development"],
  },
  {
    slug: "honest-hong-auto-body",
    title: "Honest Hong Auto Body",
    date: "TBD",
    summary: "Experience at Honest Hong Auto Body.",
    details: ["Experience with Honest Hong Auto Body."],
    tags: ["Auto Body"],
  },
  */
  {
    slug: "genexis-design-qa",
    title: "Genexis Design",
    role: "QA Tester",
    image: "/images/icons/genexisDesignColoured.png",
    date: "Fall '23",
    link: "https://www.genexissystems.com/",
    summary: "QA co-op experience at Genexis Design.",
    details: ["Quality assurance co-op at Genexis Design."],
    tags: ["Quality Assurance"],
  },
  // Copy an object, update its fields and slug, then add it here for a new experience.
];
