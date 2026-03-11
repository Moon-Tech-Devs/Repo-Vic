import { motion } from "framer-motion";
import { Shield, Zap, Heart } from "lucide-react";

const benefits = [
  { icon: Shield, title: "Modern Equipment", desc: "State-of-the-art technology for precise, comfortable procedures." },
  { icon: Zap, title: "Painless Treatments", desc: "Gentle techniques and sedation options so you stay relaxed." },
  { icon: Heart, title: "Compassionate Care", desc: "A warm, friendly team that treats you like family." },
];

const BenefitsSection = () => (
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
          Why Choose <span className="gradient-text">SmileCare</span>
        </h2>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto font-light">
          Your comfort and health come first — always.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
        {benefits.map((b, i) => (
          <motion.div
            key={b.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.12 }}
            className="text-center"
          >
            <div className="w-16 h-16 mx-auto mb-5 rounded-full flex items-center justify-center floating"
              style={{ background: "var(--gradient-dental)", boxShadow: "var(--shadow-glow)" }}>
              <b.icon className="w-7 h-7 text-primary-foreground" />
            </div>
            <h3 className="text-lg font-semibold mb-2 text-foreground">{b.title}</h3>
            <p className="text-muted-foreground font-light text-sm leading-relaxed max-w-xs mx-auto">{b.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default BenefitsSection;
