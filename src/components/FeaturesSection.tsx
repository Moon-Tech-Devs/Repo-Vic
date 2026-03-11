import { motion } from "framer-motion";
import { Droplets, Sparkles, Layers, Zap } from "lucide-react";

const features = [
  { icon: Droplets, title: "Fluid Design", desc: "Organic shapes and flowing layouts that feel alive." },
  { icon: Sparkles, title: "Crystal Clear", desc: "Glass-like transparency for a premium, airy feel." },
  { icon: Layers, title: "Layered Depth", desc: "Subtle depth cues that create a sense of dimension." },
  { icon: Zap, title: "Swift & Light", desc: "Performant animations that feel instant and smooth." },
];

const FeaturesSection = () => (
  <section className="py-32 relative z-10">
    <div className="container mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl md:text-5xl font-bold mb-4 text-foreground">
          Designed with <span className="gradient-text">Purpose</span>
        </h2>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto font-light">
          Every detail crafted for clarity and delight.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="glass-card p-8 text-center group cursor-default"
          >
            <div className="w-14 h-14 mx-auto mb-5 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
              style={{ background: "var(--gradient-aqua)" }}>
              <f.icon className="w-7 h-7 text-primary-foreground" />
            </div>
            <h3 className="text-lg font-semibold mb-2 text-foreground">{f.title}</h3>
            <p className="text-muted-foreground font-light text-sm leading-relaxed">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default FeaturesSection;
