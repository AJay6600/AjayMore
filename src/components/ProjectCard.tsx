import { Github, ExternalLink, ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";

const ProjectCard = ({ project }: { project: Project }) => (
  <article className="group relative flex flex-col rounded-2xl overflow-hidden bg-card border border-border hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300">
    <div className="relative overflow-hidden h-56">
      <img
        src={project.image}
        alt={project.title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
      <span className="absolute top-4 left-4 inline-flex items-center px-3 py-1 rounded-full text-[11px] font-medium tracking-wider uppercase bg-background/90 text-primary backdrop-blur-sm border border-primary/20">
        {project.category}
      </span>
    </div>

    <div className="flex flex-col flex-1 p-6">
      <div className="flex items-start justify-between gap-3 mb-2">
        <h3 className="font-heading text-xl font-bold text-foreground group-hover:text-primary transition-colors">
          {project.title}
        </h3>
        <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
      </div>
      <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-1.5 mb-5">
        {project.tech.map((t) => (
          <span
            key={t}
            className="inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-medium bg-primary/5 text-foreground/80 border border-primary/15"
          >
            {t}
          </span>
        ))}
      </div>

      <div className="mt-auto flex items-center gap-3 pt-4 border-t border-border">
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary transition-colors"
        >
          <Github className="w-4 h-4" />
          GitHub
        </a>
        <span className="w-px h-4 bg-border" />
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:gap-3 transition-all"
        >
          <ExternalLink className="w-4 h-4" />
          Live Demo
        </a>
      </div>
    </div>
  </article>
);

export default ProjectCard;
