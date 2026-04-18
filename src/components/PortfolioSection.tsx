import {
  Code2,
  Server,
  Database,
  Brain,
  Wrench,
  Layout,
  TestTube,
} from "lucide-react";

import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";

const skillCategories = [
  {
    icon: Code2,
    title: "Languages",
    skills: ["C", "C++", "Java", "Python", "JavaScript", "TypeScript"],
  },
  {
    icon: Layout,
    title: "Frontend & Mobile",
    skills: [
      "HTML",
      "CSS",
      "Tailwind CSS",
      "React.js",
      "React Native",
      "Android",
    ],
  },
  {
    icon: Server,
    title: "Backend & APIs",
    skills: [
      "Node.js",
      "Express.js",
      "GraphQL",
      "REST APIs",
      "OAuth",
      "Hasura",
    ],
  },
  {
    icon: Database,
    title: "Databases & Enterprise",
    skills: ["MySQL", "PostgreSQL", "MongoDB", "NetSuite"],
  },
  {
    icon: Brain,
    title: "AI & Automation",
    skills: ["GenAI", "Prompt Engineering", "LangChain", "N8N", "Power BI"],
  },
  {
    icon: Wrench,
    title: "Tools & Platforms",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Postman",
      "Figma",
      "Jira",
      "Antigravity",
    ],
  },
  {
    icon: TestTube,
    title: "Tools & Platforms",
    skills: ["integration", "unit", "jest", "vitest"],
  },
];

const techIconMap: Record<string, string> = {
  C: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg",
  "C++":
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
  Java: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
  Python:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  JavaScript:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  TypeScript:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
  HTML: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  CSS: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  "Tailwind CSS":
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
  "React.js":
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  "React Native":
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  Android:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/android/android-original.svg",
  "Node.js":
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  "Express.js":
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
  GraphQL:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/graphql/graphql-plain.svg",
  MySQL:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
  PostgreSQL:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
  MongoDB:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
  Git: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  GitHub:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
  "VS Code":
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg",
  Figma:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",
  Jira: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jira/jira-original.svg",
};

const PortfolioSection = () => {
  const featured = projects.slice(0, 4);
  const hasMore = projects.length > 4;

  return (
    <section
      id="portfolio"
      className="py-24 px-8 md:px-16 lg:px-24 bg-secondary/30"
    >
      <div className="max-w-6xl mx-auto">
        <p className="text-sm tracking-[0.3em] uppercase text-primary font-body mb-3">
          {/* Recent Work */}
          What I Know
        </p>
        <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-16">
          My Portfolio
        </h2>

        {/* <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
          {featured.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>

        {hasMore && (
          <div className="flex justify-center mb-24">
            <Link
              to="/projects"
              className="group inline-flex items-center gap-2 px-7 py-3 rounded-full bg-primary text-primary-foreground font-medium hover:shadow-xl hover:shadow-primary/30 hover:gap-3 transition-all"
            >
              View All Projects
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        )} */}

        {/* <p className="text-sm tracking-[0.3em] uppercase text-primary font-body mb-3">
          What I Know
        </p>
        <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-16">
          Skill Set
        </h2> */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.title}
                className="p-6 rounded-2xl border border-border bg-card hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-foreground">
                    {cat.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border border-primary/20 text-foreground bg-primary/5 hover:bg-primary/10 transition-colors"
                    >
                      {techIconMap[skill] && (
                        <img
                          src={techIconMap[skill]}
                          alt={skill}
                          className="w-4 h-4"
                          loading="lazy"
                        />
                      )}
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
