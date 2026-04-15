import { Code, Palette, Smartphone, Globe } from "lucide-react";

const services = [
  {
    icon: Code,
    title: "Web Development",
    description: "Building modern, performant web applications with clean code and best practices.",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Crafting intuitive, beautiful interfaces that delight users and drive engagement.",
  },
  {
    icon: Smartphone,
    title: "Mobile Development",
    description: "Creating seamless cross-platform mobile experiences for iOS and Android.",
  },
  {
    icon: Globe,
    title: "Brand Strategy",
    description: "Developing cohesive brand identities that resonate with your target audience.",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-24 px-8 md:px-16 lg:px-24">
      <div className="max-w-6xl mx-auto">
        <p className="text-sm tracking-[0.3em] uppercase text-primary font-body mb-3">What I Do</p>
        <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-16">
          My Services
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="group p-8 rounded-2xl border border-border bg-card hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <service.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-heading text-xl font-semibold text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
