import { motion } from "framer-motion";

const AboutSection = () => (
  <section className="py-32 relative z-10">
    <div className="container mx-auto px-6">
      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
            Where <span className="gradient-text">nostalgia</span> meets innovation
          </h2>
          <p className="text-muted-foreground font-light leading-relaxed mb-4">
            Inspired by the Frutiger Aero aesthetic of the late 2000s — an era where technology
            felt optimistic, nature blended with digital, and interfaces shimmered with possibility.
          </p>
          <p className="text-muted-foreground font-light leading-relaxed">
            We've reinterpreted that vision for today: cleaner, faster, and more refined,
            while keeping the warmth and wonder that made it timeless.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative"
        >
          <div className="glass-card p-8 relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full opacity-20"
              style={{ background: "radial-gradient(circle, hsl(195 85% 60%), transparent)" }} />
            <div className="space-y-6">
              {[
                { label: "Design Clarity", value: "98%" },
                { label: "Performance", value: "99.5%" },
                { label: "User Delight", value: "100%" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium text-foreground">{stat.label}</span>
                    <span className="text-sm font-medium gradient-text">{stat.value}</span>
                  </div>
                  <div className="h-2 rounded-full bg-secondary overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: "var(--gradient-aqua)" }}
                      initial={{ width: 0 }}
                      whileInView={{ width: stat.value }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, delay: 0.3 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default AboutSection;
