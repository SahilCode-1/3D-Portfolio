// order = keycap layout
export enum SkillNames {
  JAVA = "java",
  SPRINGBOOT = "springboot",
  MYSQL = "mysql",
  JS = "js",
  REACT = "react",
  HTML5 = "html5",
  CSS3 = "css3",
  GIT = "git",
  GITHUB = "github",
}
export type Skill = {
  id: number;
  name: string;
  label: string;
  shortDescription: string;
  color: string;
  icon: string;
  /** Optional local artwork for the 3D key; falls back to icon. */
  keyboardIcon?: string;
  /** Plastic color of the 3D keycap; independent of the HTML brand accent. */
  keyboardColor?: string;
  /** Browser KeyboardEvent.code, e.g. KeyJ. Defaults to the displayed key order. */
  shortcut?: string;
};
export const SKILLS: Record<SkillNames, Skill> = {
  [SkillNames.JAVA]: {
    id: 1,
    name: "java",
    label: "Java",
    shortDescription: "Core Java and object-oriented backend development.",
    color: "#0074BD",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
    keyboardIcon: "/assets/keyboard/logos/java.svg",
    keyboardColor: "#0074BD",
  },
  [SkillNames.SPRINGBOOT]: {
    id: 2,
    name: "springboot",
    label: "Spring Boot",
    shortDescription: "REST APIs and backend services with Spring Boot.",
    color: "#6DB33F",
    icon: "https://cdn.simpleicons.org/springboot/6DB33F",
    keyboardIcon: "/assets/keyboard/logos/springboot.svg",
    keyboardColor: "#6DB33F",
  },
  [SkillNames.MYSQL]: {
    id: 3,
    name: "mysql",
    label: "MySQL",
    shortDescription: "Relational database schemas, queries, and CRUD operations.",
    color: "#4479A1",
    icon: "https://cdn.simpleicons.org/mysql/4479A1",
    keyboardIcon: "/assets/keyboard/logos/mysql.svg",
    keyboardColor: "#4479A1",
  },
  [SkillNames.JS]: {
    id: 4,
    name: "js",
    label: "JavaScript",
    shortDescription: "Interactive frontend logic and modern scripting.",
    color: "#f0db4f",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    keyboardIcon: "/assets/keyboard/logos/js.svg",
    keyboardColor: "#ff9408",
  },
  [SkillNames.REACT]: {
    id: 5,
    name: "react",
    label: "React",
    shortDescription: "Component-based user interfaces and single-page apps.",
    color: "#61dafb",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    keyboardIcon: "/assets/keyboard/logos/react.svg",
    keyboardColor: "#00cce8",
  },
  [SkillNames.HTML5]: {
    id: 6,
    name: "html5",
    label: "HTML5",
    shortDescription: "Semantic markup for accessible, responsive pages.",
    color: "#E34F26",
    icon: "https://cdn.simpleicons.org/html5/E34F26",
    keyboardIcon: "/assets/keyboard/logos/html5.svg",
    keyboardColor: "#E34F26",
  },
  [SkillNames.CSS3]: {
    id: 7,
    name: "css3",
    label: "CSS3",
    shortDescription: "Responsive layouts, styling, and visual polish.",
    color: "#663399",
    icon: "https://cdn.simpleicons.org/css/663399",
    keyboardIcon: "/assets/keyboard/logos/css3.svg",
    keyboardColor: "#663399",
  },
  [SkillNames.GIT]: {
    id: 8,
    name: "git",
    label: "Git",
    shortDescription: "Distributed version control and branching workflows.",
    color: "#f1502f",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
    keyboardIcon: "/assets/keyboard/logos/git.svg",
    keyboardColor: "#ff4622",
  },
  [SkillNames.GITHUB]: {
    id: 9,
    name: "github",
    label: "GitHub",
    shortDescription: "Repository hosting, pull requests, and collaboration.",
    color: "#181717",
    icon: "https://cdn.simpleicons.org/github/181717",
    keyboardIcon: "/assets/keyboard/logos/github.svg",
    keyboardColor: "#24292e",
  },
};

export type Experience = {
  id: number;
  // multiple periods = returning stint, avoids a duplicate card
  periods: { start: string; end: string }[];
  title: string;
  company: string;
  description: string[];
  skills: SkillNames[];
};

export const EXPERIENCE: Experience[] = [
  {
    id: 1,
    periods: [{ start: "Aug 2026", end: "Present" }],
    title: "Java Full Stack Developer Intern",
    company: "TAP Academy",
    description: [
      "Building full-stack applications using Java, Spring Boot, REST APIs and MySQL.",
      "Developing backend logic, database connectivity and CRUD operations.",
      "Creating responsive interfaces with HTML, CSS and JavaScript, managed with Git and GitHub.",
    ],
    // TODO-LINK // TODO-IMAGE // TODO-TECH-LIST: tech list / skills field not provided in prompt; kept empty to match shape without inventing
    skills: [],
  },
  {
    id: 2,
    // TODO-DATE: start date not provided yet
    periods: [{ start: "TODO-DATE", end: "Present" }],
    title: "Freelance Web Developer",
    company: "Independent",
    description: [
      "Acquired 3 local business clients through requirement gathering and customized website proposals.",
      "Developed and delivered 3 responsive business websites for dental clinics, car detailing studios, and plumbing and electrical services.",
      "Built mobile-friendly landing pages with reusable UI components using React.js, Tailwind CSS, and JavaScript.",
      "Managed end-to-end development, client feedback, website deployment, and post-delivery updates.",
    ],
    // TODO-LINK // TODO-IMAGE: no URL or logo fields in Experience type
    // TODO-TECH: Tailwind CSS requested but not in SkillNames / SKILLS; included React and JavaScript
    skills: [SkillNames.REACT, SkillNames.JS],
  },
];

export const themeDisclaimers = {
  light: [
    "Warning: Light mode emits a gazillion lumens of pure radiance!",
    "Caution: Light mode ahead! Please don't try this at home.",
    "Only trained professionals can handle this much brightness. Proceed with sunglasses!",
    "Brace yourself! Light mode is about to make everything shine brighter than your future.",
    "Flipping the switch to light mode... Are you sure your eyes are ready for this?",
  ],
  dark: [
    "Light mode? I thought you went insane... but welcome back to the dark side!",
    "Switching to dark mode... How was life on the bright side?",
    "Dark mode activated! Thanks you from the bottom of my heart, and my eyes too.",
    "Welcome back to the shadows. How was life out there in the light?",
    "Dark mode on! Finally, someone who understands true sophistication.",
  ],
};
