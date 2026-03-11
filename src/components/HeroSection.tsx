import { motion } from "framer-motion";
import { CalendarCheck, ArrowRight } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 -z-10"
        style={{
          background: "linear-gradient(135deg, hsl(210 50% 96%), hsl(200 45% 94%), hsl(215 40% 97%), hsl(205 50% 95%))",
          backgroundSize: "400% 400%",
          animation: "gradient-shift 14s ease infinite",
        }}
      />
      {/* Soft decorative orbs */}
      <div className="absolute top-20 left-[10%] w-72 h-72 rounded-full floating opacity-20"
        style={{ background: "radial-gradient(circle at 30% 30%, hsla(210, 70%, 80%, 0.5), transparent)" }} />
      <div className="absolute bottom-24 right-[8%] w-56 h-56 rounded-full floating-delayed opacity-15"
        style={{ background: "radial-gradient(circle at 30% 30%, hsla(200, 60%, 75%, 0.4), transparent)" }} />

      <div className="container mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-muted-foreground text-sm font-medium mb-8">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            Now accepting new patients
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
            <span className="text-foreground">Your Smile, </span>
            <span className="gradient-text">Our Priority</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 font-light leading-relaxed">
            Experience gentle, professional dental care in a warm and welcoming environment.
            Modern techniques for a healthier, brighter smile.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#appointment"
            className="btn-float inline-flex items-center gap-2 px-8 py-4 rounded-full text-primary-foreground font-medium text-lg"
            style={{ background: "var(--gradient-dental)" }}
          >
            <CalendarCheck className="w-5 h-5" /> Book Appointment
          </a>
          <a
            href="#services"
            className="btn-float glass-panel px-8 py-4 rounded-full text-foreground font-medium text-lg inline-flex items-center gap-2"
          >
            Our Services <ArrowRight className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
