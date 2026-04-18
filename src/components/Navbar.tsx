import {
  Download,
  Home,
  User,
  Briefcase,
  FolderKanban,
  Mail,
} from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Experience", href: "#experience", icon: Briefcase },
  { label: "Portfolio", href: "#portfolio", icon: FolderKanban },
  { label: "About", href: "#about", icon: User },
  { label: "Contact Me", href: "#contact-me", icon: Mail },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      // switch to pill nav after scrolling past most of hero
      setScrolled(window.scrollY > window.innerHeight * 0.7);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Top navbar — desktop only, hides once scrolled past hero */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 hidden md:flex items-center justify-between px-8 md:px-16 py-5 bg-background/80 backdrop-blur-sm transition-all duration-300 ${
          scrolled
            ? "opacity-0 -translate-y-full pointer-events-none"
            : "opacity-100 translate-y-0"
        }`}
      >
        <a href="#" className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-heading font-bold text-sm">
            A
          </div>
          <span className="font-heading font-bold text-lg text-foreground">
            Ajay
          </span>
        </a>

        <ul className="flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#"
          className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-foreground text-sm font-medium text-foreground hover:bg-foreground hover:text-background transition-colors"
        >
          Download CV
          <Download className="w-4 h-4" />
        </a>
      </nav>

      {/* Floating pill nav — always on mobile, shown after scrolling on desktop. Anchored bottom on both. */}
      <nav
        className={`fixed left-1/2 -translate-x-1/2 z-50 transition-all duration-300 bottom-6 ${
          scrolled
            ? "md:opacity-100 md:translate-y-0 md:pointer-events-auto"
            : "md:opacity-0 md:translate-y-4 md:pointer-events-none"
        }`}
      >
        <ul className="flex items-center gap-1 px-3 py-2 rounded-full bg-background/40 backdrop-blur-xl border border-border/40 shadow-lg shadow-foreground/5">
          <li>
            <a
              href="#"
              aria-label="Home"
              className="flex items-center justify-center w-10 h-10 rounded-full text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
            >
              <Home className="w-4 h-4" />
            </a>
          </li>
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <li key={link.label}>
                <a
                  href={link.href}
                  aria-label={link.label}
                  title={link.label}
                  className="flex items-center justify-center w-10 h-10 rounded-full text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
};

export default Navbar;
