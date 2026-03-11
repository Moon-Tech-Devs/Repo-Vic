import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated gradient background */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background: "linear-gradient(135deg, hsl(200 90% 94%), hsl(190 80% 90%), hsl(210 85% 95%), hsl(180 70% 92%))",
          backgroundSize: "400% 400%",
          animation: "gradient-shift 12s ease infinite",
        }}
      />
      {/* Glass orbs */}
      <div className="absolute top-20 left-[15%] w-64 h-64 rounded-full floating opacity-30"
        style={{ background: "radial-gradient(circle at 30% 30%, hsla(195, 90%, 80%, 0.6), transparent)" }} />
      <div className="absolute bottom-32 right-[10%] w-48 h-48 rounded-full floating-delayed opacity-25"
        style={{ background: "radial-gradient(circle at 30% 30%, hsla(180, 80%, 75%, 0.5), transparent)" }} />

      <div className="container mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
            <span className="text-foreground">Experience the </span>
            <span className="gradient-text">Future</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 font-light leading-relaxed">
            A serene digital experience blending nostalgia with modern design.
            Clean interfaces, flowing interactions, and crystal-clear aesthetics.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <button
            className="btn-glow inline-flex items-center gap-2 px-8 py-4 rounded-full text-primary-foreground font-medium text-lg"
            style={{ background: "var(--gradient-aqua)" }}
          >
            Get Started <ArrowRight className="w-5 h-5" />
          </button>
          <button className="btn-glow glass-panel px-8 py-4 rounded-full text-foreground font-medium text-lg">
            Learn More
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
