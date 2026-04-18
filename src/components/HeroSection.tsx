import heroPortrait from "@/assets/hero-portrait.png";
import eumentisLogo from "@/assets/eumentis.svg";
import lolLogo from "@/assets/LOL.png";
import { Instagram, Linkedin, Github } from "lucide-react";

const socialLinks = [
  {
    icon: Instagram,
    href: "https://www.instagram.com/aj.aymore/",
    label: "Instagram",
  },
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/in/ajay-more-62b309251/",
    label: "LinkedIn",
  },
  { icon: Github, href: "https://github.com/AJay6600", label: "GitHub" },
];

const logos = [
  { name: "eumentis", src: eumentisLogo },
  { name: "lol", src: lolLogo },
];

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20 px-4">
      {/* Background blobs */}
      <div className="absolute top-20 right-10 w-[400px] h-[400px] rounded-full bg-gradient-to-br from-primary/10 to-transparent blur-3xl pointer-events-none" />
      <div
        className="absolute bottom-40 left-20 w-[300px] h-[300px] rounded-full blur-3xl pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, hsl(330 70% 85% / 0.3), transparent)",
        }}
      />
      <div className="absolute top-40 left-10 w-[200px] h-[200px] rounded-full bg-gradient-to-br from-primary/5 to-transparent blur-2xl pointer-events-none" />

      {/* Social icons - left side */}
      <div className="hidden md:flex flex-col gap-5 absolute left-8 top-1/2 -translate-y-1/2 z-10">
        {socialLinks.map(({ icon: Icon, href, label }) => (
          <a
            key={label}
            href={href}
            aria-label={label}
            className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground transition-colors"
          >
            <Icon className="w-4 h-4" />
          </a>
        ))}
      </div>

      {/* Decorative arcs */}
      <div className="absolute top-32 right-1/4 w-[180px] h-[180px] rounded-full border border-muted-foreground/15 pointer-events-none" />
      <div className="absolute bottom-60 left-1/4 w-[60px] h-[60px] rounded-full border border-muted-foreground/10 pointer-events-none" />

      {/* Portrait with creative frame */}
      <div className="relative mb-6 group">
        {/* Soft glow halo */}
        <div className="absolute inset-0 -m-6 rounded-[45%] bg-gradient-to-br from-primary/30 via-primary/10 to-transparent blur-2xl opacity-70 pointer-events-none" />

        {/* Dashed orbiting ring */}
        <svg
          className="absolute -inset-10 w-[calc(100%+80px)] h-[calc(100%+80px)] pointer-events-none animate-spin"
          style={{ animationDuration: "40s" }}
          viewBox="0 0 400 450"
          fill="none"
        >
          <ellipse
            cx="200"
            cy="225"
            rx="155"
            ry="195"
            stroke="hsl(var(--primary))"
            strokeWidth="1.2"
            strokeDasharray="3 8"
            opacity="0.45"
          />
        </svg>

        {/* Gradient sweep arcs */}
        <svg
          className="absolute -inset-6 w-[calc(100%+48px)] h-[calc(100%+48px)] pointer-events-none"
          viewBox="0 0 400 450"
          fill="none"
        >
          <defs>
            <linearGradient id="arcGrad" x1="0" y1="0" x2="1" y2="1">
              <stop
                offset="0%"
                stopColor="hsl(var(--primary))"
                stopOpacity="0.9"
              />
              <stop
                offset="100%"
                stopColor="hsl(var(--primary))"
                stopOpacity="0"
              />
            </linearGradient>
          </defs>
          <path
            d="M120 90 Q70 225 145 390"
            stroke="url(#arcGrad)"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M285 75 Q345 225 255 405"
            stroke="url(#arcGrad)"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
        </svg>

        {/* Floating accent dots */}
        <span className="absolute -top-2 -left-4 w-3 h-3 rounded-full bg-primary shadow-[0_0_20px_hsl(var(--primary))] animate-pulse" />
        <span
          className="absolute top-1/4 -right-6 w-2 h-2 rounded-full bg-primary/60 animate-pulse"
          style={{ animationDelay: "0.6s" }}
        />
        <span
          className="absolute bottom-8 -left-6 w-2.5 h-2.5 rounded-full bg-primary/40 animate-pulse"
          style={{ animationDelay: "1.2s" }}
        />

        {/* Photo with gradient ring frame */}
        <div className="relative z-10 p-[3px] rounded-[40%] bg-gradient-to-br from-primary via-primary/40 to-transparent shadow-2xl shadow-primary/20 transition-transform duration-500 group-hover:scale-[1.02]">
          <div className="w-64 h-72 md:w-72 md:h-80 rounded-[40%] overflow-hidden bg-card">
            <img
              src={heroPortrait}
              alt="Ajay More portrait"
              className="w-full h-full object-cover object-top"
              width={512}
              height={640}
            />
          </div>
        </div>
      </div>

      {/* Name and title */}
      <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold text-foreground tracking-tight text-center mt-4">
        AJAY MORE
      </h1>
      <p className="text-sm md:text-base tracking-[0.3em] uppercase text-muted-foreground mt-4 text-center font-body">
        Software Engineer
      </p>

      {/* Company logos */}
      <div className="flex items-center gap-8 md:gap-14 mt-16 mb-8 opacity-40 flex-wrap justify-center px-4">
        {logos.map((logo) => (
          <span
            key={logo.name}
            className="flex items-center justify-center text-lg md:text-2xl font-bold text-foreground tracking-tight font-body"
          >
            <img
              src={logo.src}
              alt={logo.name}
              className="h-6 md:h-8 object-contain"
            />
          </span>
        ))}
      </div>
    </section>
  );
};

export default HeroSection;
