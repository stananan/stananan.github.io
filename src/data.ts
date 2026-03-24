// ============================================
// Portfolio Data - Replace placeholder text with your own content
// ============================================

export interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  githubLink: string;
  liveLink: string;
  image: string;
}

export interface PersonalInfo {
  name: string;
  title: string;
  tagline: string;
  email: string;
  github: string;
  linkedin: string;
  resumeLink: string;
}

export interface NavLink {
  path: string;
  label: string;
}

export const personalInfo: PersonalInfo = {
  name: "stanley ho",
  title: "High School Student",
  tagline: "junior @ marincatholic",
  email: "stanleyho862@gmail.com",
  github: "https://github.com/stananan",
  linkedin: "https://www.linkedin.com/in/stanley-ho-66748a338/",
  resumeLink: "/resume.pdf",
};

export const projects: Project[] = [
  {
    id: 1,
    title: "marin catholic cs",
    description: "as co-president of the marin catholic cs club, i oversee and develop most of the projects. they range from fun parody web games to hackathon projects",
    technologies: ["react", "js", "firebase"],
    githubLink: "https://github.com/MarinCatholicCS/MarinCatholicCS.github.io",
    liveLink: "https://marincatholiccs.github.io/",
    image: "../../marincatholiccs.png",
  },
  {
    id: 2,
    title: "cos-visualizer",
    description: "after learning about dot product in pre-calc, i was inspired to make a cosine similarity visualizer to show the textual similarity of sentences in natural language processing when turned into vectors",
    technologies: ["react", "transformer.js", "three.js"],
    githubLink: "https://github.com/stananan/cos-visualizer",
    liveLink: "https://stananan.github.io/cos-visualizer/",
    image: "../../cos-visualizer.png",
  },
  {
    id: 4,
    title: "blewit",
    description: "full stack app made in the summer of eighth grade in the class, 'advanced web development'. you can tell it was made by a eighth grader",
    technologies: ["php", "mysql", "css"],
    githubLink: "https://github.com/stananan/blewIt",
    liveLink: "https://atdpsites.berkeley.edu/sho/aic/blewIt/index.php",
    image: "../../blewit.png",
  },
];

export const skills = {
  programminglanguages: ["javascript", "typescript", "java", "python", "php"],
  technical: ["react", "git", "firebase", "rest apis", "cad", "arduino"],
  personal: ["public speaking", "leadership", "time management"],
};

export const education = {
  school: "marin catholic",
  graduationYear: "2027",
  relevantCourses: [
    "ap chem",
    "ap csa",
    "apush",
    "ap lang",
    "ap spanish",
    "macroeconomics (college of marin)",
    "intro to engineering (college of marin)"
  ],
};

export interface Hackathon {
  id: number;
  name: string;
  year: string;
  project: string;
  projectDescription: string;
  award: string;
  theme?: string;
  technologies: string[];
  githubLink: string;
  liveLink: string;
}

export const hackathonsDescription = "i love hackathons — building something real under pressure, with people who care as much as you do.";

export const hackathons: Hackathon[] = [
  {
    id: 1,
    name: "bullhacks 2026",
    year: "2026",
    project: "voluntir",
    projectDescription: "a platform that connects organizations and volunteers more effectively than current solutions. built in collaboration with nico zametto",
    award: "1st place",
    technologies: ["react", "firebase", "claude api", "remotion.js", "leaflet.js", "transformer.js"],
    githubLink: "https://github.com/MarinCatholicCS/voluntir",
    liveLink: "https://marincatholiccs.github.io/voluntir/",
  },
  {
    id: 2,
    name: "stanghacks 2026",
    year: "2026",
    project: "voluntir",
    projectDescription: "an upgraded version of our bullhacks build — we refined the ui, tightened the volunteer-matching logic, and shipped new features based on judge feedback, all within the stanghacks time limit",
    award: "honorable mention",
    technologies: ["react", "firebase", "claude api", "remotion.js", "leaflet.js", "transformer.js"],
    githubLink: "https://github.com/MarinCatholicCS/voluntir",
    liveLink: "https://marincatholiccs.github.io/voluntir/",
  },
  {
    id: 3,
    name: "lancer hacks 2026",
    year: "2026",
    project: "terraview",
    projectDescription: "coming soon",
    award: "1st place",
    theme: "patterns in time",
    technologies: [],
    githubLink: "",
    liveLink: "",
  },
];

export const interests: string[] = [
  "web development",
  "artificial inteligence",
  "robotics",
  "mechanical engineering",
  "entrepreneurship"
];

export const navLinks: NavLink[] = [
  { path: "#home", label: "Home" },
  { path: "#projects", label: "Projects" },
  { path: "#hackathons", label: "Hackathons" },
  { path: "#about", label: "About" },
];
