import { motion } from "framer-motion";
import { MapPin, Phone, Clock, MessageCircle } from "lucide-react";

const info = [
  { icon: MapPin, label: "123 Dental Avenue, Suite 200, New York, NY" },
  { icon: Phone, label: "(555) 123-4567" },
  { icon: Clock, label: "Mon–Fri: 8AM–6PM · Sat: 9AM–2PM" },
];

const ContactSection = () => (
  <section className="py-28 relative z-10">
    <div className="container mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl md:text-5xl font-bold mb-4 text-foreground">
          Get in <span className="gradient-text">Touch</span>
        </h2>
        <p className="text-muted-foreground text-lg font-light">
          We're here to help — reach out anytime.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="max-w-lg mx-auto glass-card p-8 space-y-6"
      >
        {info.map((item) => (
          <div key={item.label} className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: "var(--gradient-dental)" }}>
              <item.icon className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-sm text-muted-foreground font-light pt-2">{item.label}</span>
          </div>
        ))}

        <a
          href="https://wa.me/15551234567"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-float w-full inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-medium text-lg"
          style={{ background: "linear-gradient(135deg, hsl(142 70% 45%), hsl(152 65% 40%))", color: "white" }}
        >
          <MessageCircle className="w-5 h-5" /> Chat on WhatsApp
        </a>
      </motion.div>
    </div>
  </section>
);

export default ContactSection;
