import heroPortrait from "@/assets/hero-portrait.jpg";
import { Instagram } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20 px-4">
      {/* Background blobs */}
      <div className="absolute top-20 right-10 w-[400px] h-[400px] rounded-full bg-gradient-to-br from-primary/10 to-transparent blur-3xl pointer-events-none" />
      <div className="absolute bottom-40 left-20 w-[300px] h-[300px] rounded-full blur-3xl pointer-events-none" style={{ background: 'radial-gradient(circle, hsl(330 70% 85% / 0.3), transparent)' }} />
      <div className="absolute top-40 left-10 w-[200px] h-[200px] rounded-full bg-gradient-to-br from-primary/5 to-transparent blur-2xl pointer-events-none" />

      {/* Social icons - left side */}
      <div className="hidden md:flex flex-col gap-5 absolute left-8 top-1/2 -translate-y-1/2 z-10">
        {[Instagram].map((Icon, i) => (
          <a
            key={i}
            href="#"
            className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground transition-colors"
          >
            <Icon className="w-4 h-4" />
          </a>
        ))}
        <a href="#" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground transition-colors text-xs font-bold">
          Bē
        </a>
        <a href="#" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground transition-colors">
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="2.5"/><circle cx="19" cy="12" r="2.5"/><circle cx="5" cy="12" r="2.5"/></svg>
        </a>
      </div>

      {/* Decorative arcs */}
      <div className="absolute top-32 right-1/4 w-[180px] h-[180px] rounded-full border border-muted-foreground/15 pointer-events-none" />
      <div className="absolute bottom-60 left-1/4 w-[60px] h-[60px] rounded-full border border-muted-foreground/10 pointer-events-none" />

      {/* Portrait with circular frame */}
      <div className="relative mb-6">
        {/* Green decorative curves */}
        <svg className="absolute -inset-8 w-[calc(100%+64px)] h-[calc(100%+64px)] pointer-events-none" viewBox="0 0 400 450" fill="none">
          <ellipse cx="200" cy="225" rx="140" ry="180" stroke="hsl(var(--primary))" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.4" />
          <path d="M120 100 Q80 225 140 380" stroke="hsl(var(--primary))" strokeWidth="1.5" fill="none" opacity="0.6" />
          <path d="M280 80 Q340 225 260 400" stroke="hsl(var(--primary))" strokeWidth="1.5" fill="none" opacity="0.6" />
        </svg>

        {/* "COME ON LET'S TALK" circular text */}
        <div className="absolute -right-16 top-4 w-24 h-24">
          <svg viewBox="0 0 100 100" className="w-full h-full animate-spin" style={{ animationDuration: '10s' }}>
            <defs>
              <path id="circle" d="M 50,50 m -35,0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" />
            </defs>
            <text className="text-[11px] fill-muted-foreground uppercase tracking-[3px]" style={{ fontFamily: 'var(--font-body)' }}>
              <textPath href="#circle">COME ON LET'S TALK • </textPath>
            </text>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-6 h-6 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center">
              <svg className="w-3 h-3 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7M17 7H7M17 7V17"/></svg>
            </div>
          </div>
        </div>

        {/* Photo circle */}
        <div className="w-64 h-72 md:w-72 md:h-80 rounded-[40%] overflow-hidden border-2 border-primary/20 relative z-10">
          <img
            src={heroPortrait}
            alt="Scott Eastwood portrait"
            className="w-full h-full object-cover object-top"
            width={512}
            height={640}
          />
        </div>
      </div>

      {/* Name and title */}
      <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold text-foreground tracking-tight text-center mt-4">
        Scott Eastwood
      </h1>
      <p className="text-sm md:text-base tracking-[0.3em] uppercase text-muted-foreground mt-4 text-center font-body">
        Software Engineer &nbsp;//&nbsp; Product Designer
      </p>

      {/* Company logos */}
      <div className="flex items-center gap-8 md:gap-14 mt-16 mb-8 opacity-40 flex-wrap justify-center px-4">
        {["slack", "amazon", "logitech", "Google", "facebook"].map((name) => (
          <span key={name} className="text-lg md:text-2xl font-bold text-foreground tracking-tight font-body lowercase first-letter:uppercase">
            {name}
          </span>
        ))}
      </div>
    </section>
  );
};

export default HeroSection;
