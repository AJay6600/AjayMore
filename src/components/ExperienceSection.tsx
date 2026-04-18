import { Briefcase } from "lucide-react";
import eumentisLogo from "@/assets/eumentis.svg";
import eumentisSmallLogo from "@/assets/eumentisSmallLogo.png";

const experiences = [
  {
    timelineIcon: eumentisSmallLogo,
    role: "Junior Software Engineer",
    company: eumentisLogo,
    period: "2024 — Present",
    description:
      "Working across frontend and backend development, contributing to testing, building mobile applications, and supporting automation efforts across the platform.",
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-24 px-8 md:px-16 lg:px-24">
      <div className="max-w-6xl mx-auto">
        <p className="text-sm tracking-[0.3em] uppercase text-primary font-body mb-3">
          My Journey
        </p>
        <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-16">
          Experience
        </h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-[23px] top-2 bottom-2 w-px bg-border hidden md:block" />

          <div className="space-y-12">
            {experiences.map((exp, i) => (
              <div key={i} className="flex gap-8 group">
                {/* Timeline dot */}
                <div className="hidden md:flex flex-col items-center">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 transition-colors shrink-0">
                    <img
                      src={exp.timelineIcon}
                      className="h-8 md:h-8 object-contain"
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 p-6 rounded-2xl border border-border bg-card hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3 gap-2">
                    <h3 className="font-heading text-xl font-semibold text-foreground">
                      {exp.role}
                    </h3>
                    <span className="text-xs tracking-wider uppercase text-muted-foreground bg-secondary px-3 py-1 rounded-full w-fit">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-primary mb-2">
                    <img
                      src={exp.company}
                      className="h-4 md:h-4 object-contain"
                    />
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
