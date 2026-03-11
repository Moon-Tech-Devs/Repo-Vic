import { motion } from "framer-motion";
import { Sparkles, SmilePlus, Stethoscope, Wrench, HeartPulse } from "lucide-react";

const services = [
  { icon: Sparkles, title: "Teeth Whitening", desc: "Professional whitening for a brilliant, confident smile." },
  { icon: SmilePlus, title: "Dental Cleaning", desc: "Thorough cleaning to maintain healthy gums and teeth." },
  { icon: Stethoscope, title: "General Dentistry", desc: "Comprehensive check-ups, fillings, and preventive care." },
  { icon: Wrench, title: "Orthodontics", desc: "Modern braces and aligners for a perfectly straight smile." },
  { icon: HeartPulse, title: "Implants", desc: "Natural-looking dental implants for lasting restoration." },
];

const FeaturesSection = () => (
  <section className="py-28 relative z-10">
    <div className="container mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl md:text-5xl font-bold mb-4 text-foreground">
          Our <span className="gradient-text">Services</span>
        </h2>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto font-light">
          Comprehensive dental care tailored to your needs.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="glass-card p-8 text-center group cursor-default"
          >
            <div className="w-14 h-14 mx-auto mb-5 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
              style={{ background: "var(--gradient-dental)" }}>
              <s.icon className="w-7 h-7 text-primary-foreground" />
            </div>
            <h3 className="text-lg font-semibold mb-2 text-foreground">{s.title}</h3>
            <p className="text-muted-foreground font-light text-sm leading-relaxed">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default FeaturesSection;
