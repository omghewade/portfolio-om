// Om Ghewade — Skills & Experience
export enum SkillNames {
  JAVA = "java",
  PYTHON = "python",
  SQL = "sql",
  SPRING_BOOT = "springboot",
  DOCKER = "docker",
  KUBERNETES = "kubernetes",
  AZURE = "azure",
  AWS = "aws",
  GIT = "git",
  GITHUB = "github",
  JENKINS = "jenkins",
  MAVEN = "maven",
  FLASK = "flask",
  REDIS = "redis",
  LINUX = "linux",
  POSTGRES = "postgres",
  MONGODB = "mongodb",
  REST_API = "restapi",
  HTML = "html",
  CSS = "css",
  REACT = "react",
  NEXTJS = "nextjs",
  NODEJS = "nodejs",
  TAILWIND = "tailwind",
  VERCEL = "vercel",
  JS = "js",
}
export type Skill = {
  id: number;
  name: string;
  label: string;
  shortDescription: string;
  color: string;
  icon: string;
};
export const SKILLS: Record<SkillNames, Skill> = {
  [SkillNames.JAVA]: {
    id: 1,
    name: "java",
    label: "Java",
    shortDescription: "Write once, run everywhere — the OG enterprise king! ☕🔥",
    color: "#f89820",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
  },
  [SkillNames.PYTHON]: {
    id: 2,
    name: "python",
    label: "Python",
    shortDescription: "From scripting to ML, Python does it all, no cap! 🐍💯",
    color: "#3776ab",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  },
  [SkillNames.SQL]: {
    id: 3,
    name: "sql",
    label: "SQL",
    shortDescription: "SELECT * FROM skills WHERE level = 'expert' 💾🔍",
    color: "#336791",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
  },
  [SkillNames.SPRING_BOOT]: {
    id: 4,
    name: "springboot",
    label: "Spring Boot",
    shortDescription: "Java backend on steroids — APIs go brrrr! 🍃🚀",
    color: "#6db33f",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg",
  },
  [SkillNames.DOCKER]: {
    id: 5,
    name: "docker",
    label: "Docker",
    shortDescription: "Containerize everything, ship it anywhere! 🐳🔥",
    color: "#2496ed",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
  },
  [SkillNames.KUBERNETES]: {
    id: 6,
    name: "kubernetes",
    label: "Kubernetes",
    shortDescription: "Orchestrating containers like a maestro! ⚙️🎶",
    color: "#326ce5",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg",
  },
  [SkillNames.AZURE]: {
    id: 7,
    name: "azure",
    label: "Microsoft Azure",
    shortDescription: "Cloud certified and cloud deployed — AZ-104 ready! ☁️💙",
    color: "#0078d4",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg",
  },
  [SkillNames.AWS]: {
    id: 8,
    name: "aws",
    label: "AWS",
    shortDescription: "Cloud foundation, certified and deployed! 🌐☁️",
    color: "#ff9900",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg",
  },
  [SkillNames.GIT]: {
    id: 9,
    name: "git",
    label: "Git",
    shortDescription: "Version control like a boss, no merge conflicts here! 🔄🕵️",
    color: "#f1502f",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  },
  [SkillNames.GITHUB]: {
    id: 10,
    name: "github",
    label: "GitHub",
    shortDescription: "Where code lives and PRs get merged! 🐙💻",
    color: "#000000",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
  },
  [SkillNames.JENKINS]: {
    id: 11,
    name: "jenkins",
    label: "Jenkins",
    shortDescription: "CI/CD pipelines on autopilot — build, test, deploy! 🏗️🔧",
    color: "#d24939",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jenkins/jenkins-original.svg",
  },
  [SkillNames.MAVEN]: {
    id: 12,
    name: "maven",
    label: "Maven",
    shortDescription: "Java build tool that keeps dependencies in check! 📦🎯",
    color: "#c71a36",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/maven/maven-original.svg",
  },
  [SkillNames.FLASK]: {
    id: 13,
    name: "flask",
    label: "Flask",
    shortDescription: "Lightweight Python APIs, quick and clean! 🧪⚡",
    color: "#000000",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg",
  },
  [SkillNames.REDIS]: {
    id: 14,
    name: "redis",
    label: "Redis",
    shortDescription: "In-memory speed demon — cache it, love it! ⚡🔴",
    color: "#dc382d",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg",
  },
  [SkillNames.LINUX]: {
    id: 15,
    name: "linux",
    label: "Linux",
    shortDescription: "chmod 777 and we're good to go! 🐧🔓",
    color: "#fff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg",
  },
  [SkillNames.POSTGRES]: {
    id: 16,
    name: "postgres",
    label: "PostgreSQL",
    shortDescription: "Relational databases done right, structured and solid! 🐘💾",
    color: "#336791",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
  },
  [SkillNames.MONGODB]: {
    id: 17,
    name: "mongodb",
    label: "MongoDB",
    shortDescription: "NoSQL flexibility for modern data flows! 🍃💪",
    color: "#47a248",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
  },
  [SkillNames.REST_API]: {
    id: 18,
    name: "restapi",
    label: "REST APIs",
    shortDescription: "Designing clean endpoints that just work! 🔗✨",
    color: "#61dafb",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg",
  },
  [SkillNames.HTML]: {
    id: 19,
    name: "html",
    label: "HTML",
    shortDescription: "The backbone of every web page, still going strong! 🌐🔥",
    color: "#e34c26",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  },
  [SkillNames.CSS]: {
    id: 20,
    name: "css",
    label: "CSS",
    shortDescription: "Making things look pretty, one property at a time! 🎨💅",
    color: "#563d7c",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  },
  [SkillNames.REACT]: {
    id: 21,
    name: "react",
    label: "React",
    shortDescription: "Components, hooks, and virtual DOM magic! ⚛️✨",
    color: "#61dafb",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },
  [SkillNames.NEXTJS]: {
    id: 22,
    name: "nextjs",
    label: "Next.js",
    shortDescription: "Full-stack React framework for production apps! 🔺🚀",
    color: "#fff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
  },
  [SkillNames.NODEJS]: {
    id: 23,
    name: "nodejs",
    label: "Node.js",
    shortDescription: "JavaScript on the server — async and fast! 🟢⚡",
    color: "#6cc24a",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  },
  [SkillNames.TAILWIND]: {
    id: 24,
    name: "tailwind",
    label: "Tailwind CSS",
    shortDescription: "Utility-first CSS that makes styling a breeze! 🌪️💨",
    color: "#38bdf8",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg",
  },
  [SkillNames.VERCEL]: {
    id: 25,
    name: "vercel",
    label: "Vercel",
    shortDescription: "Deploy in seconds, scale without worries! 🚀🌿",
    color: "#6cc24a",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg",
  },
  [SkillNames.JS]: {
    id: 26,
    name: "js",
    label: "JavaScript",
    shortDescription: "The language of the web, running everywhere! 💛🌐",
    color: "#f0db4f",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  },
};

export type Experience = {
  id: number;
  startDate: string;
  endDate: string;
  title: string;
  company: string;
  description?: string[];
  skills?: SkillNames[];
};

export const EXPERIENCE: Experience[] = [
  {
    id: 1,
    startDate: "Jun 2023",
    endDate: "Jul 2023",
    title: "Cloud Intern",
    company: "IBN Technologies Ltd.",
    description: [
      "Assisted in implementing CI/CD pipelines to automate build, testing, and deployment processes.",
      "Worked with Docker and cloud platforms to support application deployment.",
      "Collaborated with development teams to troubleshoot deployment and configuration issues.",
      "Contributed to software testing, debugging, and infrastructure automation activities.",
    ],
    skills: [
      SkillNames.DOCKER,
      SkillNames.JENKINS,
      SkillNames.GIT,
      SkillNames.AZURE,
      SkillNames.LINUX,
    ],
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

export type Award = {
  year: string;
  title: string;
  competition: string;
};

export const AWARDS: Award[] = [
  { year: "2026", title: "3rd Prize", competition: "Logica 5.0 National Project Competition (ACM)" },
  { year: "2026", title: "Consolation Prize", competition: "NLPC-2026" },
  { year: "2025", title: "K-Impact Innovation Contest", competition: "KPIT" },
  { year: "2024", title: "Special Prize", competition: "Technical Milestone" },
  { year: "2023", title: "1st Prize", competition: "Tech-Mania" },
  { year: "2023", title: "2nd Prize", competition: "National Technothon" },
  { year: "2023", title: "2nd Prize", competition: "Automation Ascension" },
  { year: "2023", title: "3rd Prize", competition: "PRAKALP" },
  { year: "2022", title: "Best Paper Award (1st Prize)", competition: "NCACSE" },
];

export type Certification = {
  title: string;
};

export const CERTIFICATIONS: Certification[] = [
  { title: "Microsoft Certified: Azure Administrator Associate (AZ-104)" },
  { title: "Microsoft Certified: Azure Fundamentals (AZ-900)" },
  { title: "AWS Certifications (AWS Cloud Foundation)" },
  { title: "CCNA: Introduction to Networks" },
];

