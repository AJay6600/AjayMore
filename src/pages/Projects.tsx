import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { projects } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";

const Projects = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-8 md:px-16 lg:px-24 py-20">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors mb-10"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to home
        </Link>

        <p className="text-sm tracking-[0.3em] uppercase text-primary font-body mb-3">All Work</p>
        <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">
          Projects
        </h1>
        <p className="text-muted-foreground max-w-2xl mb-16">
          A complete collection of things I've built — from full-stack web apps to mobile experiences and AI experiments.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
