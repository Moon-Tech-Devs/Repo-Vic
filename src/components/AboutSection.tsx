import { motion } from "framer-motion";
import { Award, GraduationCap, Clock } from "lucide-react";

const AboutSection = () => (
  <section className="py-28 relative z-10">
    <div className="container mx-auto px-6">
      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
            Meet <span className="gradient-text">Dr. Sarah Mitchell</span>
          </h2>
          <p className="text-muted-foreground font-light leading-relaxed mb-4">
            With over 15 years of experience in cosmetic and general dentistry,
            Dr. Mitchell is dedicated to providing personalized, gentle care for
            every patient.
          </p>
          <p className="text-muted-foreground font-light leading-relaxed">
            She believes in building lasting relationships through trust,
            transparency, and the highest standard of dental treatment.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div className="glass-card p-8 space-y-6">
            {[
              { icon: GraduationCap, label: "Harvard School of Dental Medicine" },
              { icon: Award, label: "Board Certified — ADA Member" },
              { icon: Clock, label: "15+ Years of Experience" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: "var(--gradient-dental)" }}>
                  <item.icon className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-sm font-medium text-foreground">{item.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default AboutSection;
