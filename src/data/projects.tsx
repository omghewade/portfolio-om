import SlideShow from "@/components/slide-show";
import { Button } from "@/components/ui/button";
import { TypographyP } from "@/components/ui/typography";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";

const BASE_PATH = "/assets/projects-screenshots";
const PLACEHOLDER_IMG = "/assets/logo-dark.svg";

const MaskIcon = ({ src, title }: { src: string; title?: string }) => (
  <span
    role="img"
    aria-label={title}
    className="block bg-current"
    style={{
      width: "1em",
      height: "1em",
      WebkitMaskImage: `url(${src})`,
      maskImage: `url(${src})`,
      WebkitMaskRepeat: "no-repeat",
      maskRepeat: "no-repeat",
      WebkitMaskPosition: "center",
      maskPosition: "center",
      WebkitMaskSize: "contain",
      maskSize: "contain",
    }}
  />
);

const ProjectsLinks = ({ live, github }: { live?: string; github?: string }) => {
  if ((!live || live === "#") && !github) return null;
  return (
    <div className="flex flex-col md:flex-row items-center justify-start gap-3 my-3 mb-8">
      {live && live !== "#" && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={live}
        >
          <Button variant={"default"} size={"sm"}>
            Visit Website
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
      {github && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={github}
        >
          <Button variant={"outline"} size={"sm"}>
            View Source
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
    </div>
  );
};

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};

const brand = (title: string, file: string): Skill => ({
  title,
  bg: "black",
  fg: "white",
  icon: <MaskIcon src={`/assets/logos/${file}`} title={title} />,
});

const PROJECT_SKILLS = {
  java: brand("Java", "nextdotjs-mono.svg"),
  springboot: brand("Spring Boot", "nextdotjs-mono.svg"),
  azure: brand("Azure", "cloudflare-mono.svg"),
  docker: brand("Docker", "docker-mono.svg"),
  jenkins: brand("Jenkins", "nextdotjs-mono.svg"),
  kubernetes: brand("Kubernetes", "nextdotjs-mono.svg"),
  redis: brand("Redis", "redis-mono.svg"),
  python: brand("Python", "python-mono.svg"),
  postgres: brand("PostgreSQL", "postgresql-mono.svg"),
  powerbi: brand("Power BI", "nextdotjs-mono.svg"),
  flask: brand("Flask", "nextdotjs-mono.svg"),
};

export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: React.ReactNode | any;
  github?: string;
  live: string;
};

const projects: Project[] = [
  {
    id: "fraud-detection",
    category: "Cloud & Security",
    title: "Fraud Call Detection System",
    src: PLACEHOLDER_IMG,
    screenshots: [],
    live: "#",
    skills: {
      frontend: [
        PROJECT_SKILLS.powerbi,
      ],
      backend: [
        PROJECT_SKILLS.java,
        PROJECT_SKILLS.springboot,
        PROJECT_SKILLS.azure,
        PROJECT_SKILLS.postgres,
      ],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono">
            Real-time fraud detection platform using Java Spring Boot and
            Microsoft Azure services. Processes streaming call data via Azure
            Event Hubs and Stream Analytics, with Power BI dashboards for
            visualizing fraud trends and system metrics.
          </TypographyP>
          <ul className="list-disc list-inside text-sm text-muted-foreground mt-4 space-y-1 font-mono">
            <li>Processed streaming call data using Azure Event Hubs & Stream Analytics</li>
            <li>Designed REST APIs with Azure SQL Database for secure storage</li>
            <li>Built Power BI dashboards for fraud trend visualization</li>
          </ul>
          <ProjectsLinks live={this.live} />
        </div>
      );
    },
  },
  {
    id: "cdn-implementation",
    category: "Infrastructure",
    title: "Content Delivery Network (CDN)",
    src: PLACEHOLDER_IMG,
    screenshots: [],
    live: "#",
    skills: {
      frontend: [],
      backend: [
        PROJECT_SKILLS.java,
        PROJECT_SKILLS.redis,
        PROJECT_SKILLS.docker,
      ],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono">
            Distributed content delivery solution designed to reduce latency and
            improve performance. Integrated Redis caching, load balancing, and
            optimized request routing for scalability.
          </TypographyP>
          <ul className="list-disc list-inside text-sm text-muted-foreground mt-4 space-y-1 font-mono">
            <li>Integrated Redis caching to improve response times</li>
            <li>Implemented load balancing and cache management strategies</li>
            <li>Optimized request routing and content delivery efficiency</li>
          </ul>
          <ProjectsLinks live={this.live} />
        </div>
      );
    },
  },
  {
    id: "cicd-platform",
    category: "DevOps",
    title: "Cloud-Based CI/CD Automation",
    src: PLACEHOLDER_IMG,
    screenshots: [],
    live: "#",
    skills: {
      frontend: [],
      backend: [
        PROJECT_SKILLS.jenkins,
        PROJECT_SKILLS.docker,
        PROJECT_SKILLS.kubernetes,
      ],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono">
            Automated CI/CD workflows using Jenkins, Docker, and Kubernetes.
            Streamlined application build, testing, and deployment processes to
            improve reliability and reduce manual intervention.
          </TypographyP>
          <ul className="list-disc list-inside text-sm text-muted-foreground mt-4 space-y-1 font-mono">
            <li>Built automated pipelines with Jenkins, Docker & Kubernetes</li>
            <li>Automated build, testing, and deployment processes</li>
            <li>Improved deployment reliability significantly</li>
          </ul>
          <ProjectsLinks live={this.live} />
        </div>
      );
    },
  },
];

export default projects;
