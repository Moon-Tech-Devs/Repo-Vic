import { Github, Twitter, Instagram } from "lucide-react";

const FooterSection = () => (
  <footer className="py-12 relative z-10 border-t border-border">
    <div className="container mx-auto px-6">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <span className="text-lg font-semibold gradient-text">AeroFlow</span>
        <nav className="flex gap-8">
          {["About", "Features", "Gallery", "Contact"].map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`}
              className="text-muted-foreground hover:text-foreground transition-colors text-sm font-light">
              {link}
            </a>
          ))}
        </nav>
        <div className="flex gap-4">
          {[Github, Twitter, Instagram].map((Icon, i) => (
            <a key={i} href="#" className="w-10 h-10 rounded-full flex items-center justify-center glass-card text-muted-foreground hover:text-foreground transition-colors">
              <Icon className="w-4 h-4" />
            </a>
          ))}
        </div>
      </div>
      <p className="text-center text-muted-foreground text-xs mt-8 font-light">
        © 2026 AeroFlow. Crafted with clarity.
      </p>
    </div>
  </footer>
);

export default FooterSection;
