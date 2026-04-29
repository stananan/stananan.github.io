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
  tagline: "junior @ marincatholic, co‑president of the cs club",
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
    title: "i love ush",
    description: "i do really love united states history. this is a real game that i often play in class. i wanted to play from home, so i programmed it into a website ",
    technologies: ["react", "transformer.js", ""],
    githubLink: "https://github.com/stananan/iloveush",
    liveLink: "https://iloveush.vercel.app/",
    image: "../../iloveush.png",
  },
  {
    id: 3,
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

export const hackathonsDescription = "i like going to hackathons because i get to build out random ideas while being locked inside a venue for hours.";

export const hackathons: Hackathon[] = [
  {
    id: 1,
    name: "los altos hacks 2026",
    year: "2026",
    project: "linkedhistory",
    projectDescription: "i like history. i like linkedin. you can not connect with historical figures on linkedin currently. hence, i created linked history to satisfy my desires",
    award: "major league hack track winner",
    theme: "build something cool, solo developer",
    technologies: ["react", "palantir aip", "claude"],
    githubLink: "https://linkedhistory.vercel.app/",
    liveLink: "https://github.com/stananan/linkedhistory",
  },
  {
    id: 2,
    name: "vikinghacks 2026",
    year: "2026",
    project: "flipus",
    projectDescription: "origanlly a project made for ai-generated flipbooks, our team shifted our focus from ai art to human art. flipus is a platform where artists all around the world can contribute together to communal flipbooks.",
    award: "2st place",
    theme: "digital art and creativity",
    technologies: ["react", "firebase", "cloudflare"],
    githubLink: "https://github.com/MarinCatholicCS/flipus",
    liveLink: "https://flipus.vercel.app/",
  },
  {
    id: 3,
    name: "lancerhacks 2026",
    year: "2026",
    project: "terraview",
    projectDescription: "a historical visualization app that can satisfy all your curiosities about the 'what ifs' in history. prompt to generate 'what if the nazis won ww2', and the interactive map will react accordingly",
    award: "1st place",
    theme: "patterns in time",
    technologies: ["react", "firebase", "vercel", "claude api", "geojson", "leaflet.js"],
    githubLink: "https://github.com/MarinCatholicCS/terraview",
    liveLink: "https://terraview-five.vercel.app/",
  },
  {
    id: 4,
    name: "stanghacks 2026",
    year: "2026",
    project: "voluntir 2.0",
    projectDescription: "an upgraded and more refined version of voluntir. added maps, ai tools and algorithms, and better user functionality all during the alotted time",
    award: "honorable mention",
    technologies: ["react", "firebase", "claude api", "remotion.js", "leaflet.js", "transformer.js"],
    githubLink: "https://github.com/MarinCatholicCS/voluntir",
    liveLink: "https://marincatholiccs.github.io/voluntir/",
  },
  {
    id: 5,
    name: "bullhacks 2026",
    year: "2026",
    project: "voluntir",
    projectDescription: "a platform that connects organizations and volunteers more effectively than current solutions. built in collaboration with nico zametto",
    award: "1st place",
    technologies: ["react", "firebase"],
    githubLink: "https://github.com/MarinCatholicCS/voluntir",
    liveLink: "https://marincatholiccs.github.io/voluntir/",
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
