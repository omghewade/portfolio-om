const config = {
  title: "Om Ghewade | Software Engineer",
  description: {
    long: "Explore the portfolio of Om Ghewade — Aspiring Software Development Engineer with strong foundations in Java, Spring Boot, Azure, and cloud-based solutions. Experienced in building scalable backend applications, REST APIs, and high-performance systems.",
    short:
      "Portfolio of Om Ghewade — Software Engineer specializing in Java, Spring Boot, Azure, and cloud-native backend development.",
  },
  keywords: [
    "Om Ghewade",
    "portfolio",
    "Software Engineer",
    "Java",
    "Spring Boot",
    "Azure",
    "REST APIs",
    "Docker",
    "Kubernetes",
    "Cloud",
    "Backend Developer",
  ],
  author: "Om Ghewade",
  email: "ghewadeom@gmail.com",
  site: "https://omghewade.dev",

  // for github stars button
  githubUsername: "OmGhewade",
  githubRepo: "3d-portfolio-next",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  social: {
    twitter: "https://github.com/OmGhewade",
    linkedin: "https://www.linkedin.com/in/om-ghewade-193a94249/",
    instagram: "https://github.com/OmGhewade",
    facebook: "https://github.com/OmGhewade",
    github: "https://github.com/OmGhewade",
  },
};
export { config };
