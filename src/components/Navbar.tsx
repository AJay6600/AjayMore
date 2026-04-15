import { Download } from "lucide-react";

const navLinks = ["Experience", "Portfolio", "About", "Contact Me"];

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 md:px-16 py-5 bg-background/80 backdrop-blur-sm">
      <div className="flex items-center gap-2">
        <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-heading font-bold text-sm">
          S
        </div>
        <span className="font-heading font-bold text-lg text-foreground">sewood</span>
      </div>

      <ul className="hidden md:flex items-center gap-8">
        {navLinks.map((link) => (
          <li key={link}>
            <a
              href={`#${link.toLowerCase().replace(" ", "-")}`}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {link}
            </a>
          </li>
        ))}
      </ul>

      <a
        href="#"
        className="hidden md:flex items-center gap-2 px-5 py-2.5 rounded-full border border-foreground text-sm font-medium text-foreground hover:bg-foreground hover:text-background transition-colors"
      >
        Download CV
        <Download className="w-4 h-4" />
      </a>
    </nav>
  );
};

export default Navbar;
