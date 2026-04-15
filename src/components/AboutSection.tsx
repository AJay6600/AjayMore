const stats = [
  { value: "5+", label: "Years Experience" },
  { value: "80+", label: "Projects Completed" },
  { value: "30+", label: "Happy Clients" },
  { value: "10+", label: "Awards Won" },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-8 md:px-16 lg:px-24">
      <div className="max-w-6xl mx-auto">
        <p className="text-sm tracking-[0.3em] uppercase text-primary font-body mb-3">Who I Am</p>
        <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-12">
          About Me
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-muted-foreground leading-relaxed mb-6">
              I'm a passionate software engineer and product designer with over 5 years of experience creating digital products that make a difference. I specialize in building modern web applications, crafting intuitive user interfaces, and developing brand strategies that resonate.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              My approach combines technical expertise with creative thinking, ensuring every project not only works flawlessly but also delivers an exceptional user experience. I believe in clean code, thoughtful design, and continuous learning.
            </p>
            <div className="flex flex-wrap gap-3">
              {["React", "TypeScript", "Node.js", "Figma", "Tailwind CSS", "PostgreSQL"].map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 rounded-full text-sm border border-primary/30 text-primary bg-primary/5"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="p-6 rounded-2xl border border-border bg-card text-center"
              >
                <p className="font-heading text-3xl md:text-4xl font-bold text-primary mb-2">
                  {stat.value}
                </p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
