import { motion } from "framer-motion";

const Navbar = () => (
  <motion.nav
    initial={{ opacity: 0, y: -20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
    className="fixed top-0 left-0 right-0 z-50 glass-panel"
  >
    <div className="container mx-auto px-6 py-4 flex items-center justify-between">
      <span className="text-xl font-bold gradient-text">AeroFlow</span>
      <div className="hidden md:flex gap-8">
        {["Features", "About", "Gallery", "Contact"].map((item) => (
          <a key={item} href={`#${item.toLowerCase()}`}
            className="text-muted-foreground hover:text-foreground transition-colors text-sm font-light">
            {item}
          </a>
        ))}
      </div>
      <button
        className="btn-glow px-5 py-2 rounded-full text-primary-foreground text-sm font-medium"
        style={{ background: "var(--gradient-aqua)" }}
      >
        Get Started
      </button>
    </div>
  </motion.nav>
);

export default Navbar;
