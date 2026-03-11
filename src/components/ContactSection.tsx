import { motion } from "framer-motion";
import { Send } from "lucide-react";
import { useState } from "react";

const ContactSection = () => {
  const [focused, setFocused] = useState<string | null>(null);

  return (
    <section className="py-32 relative z-10">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-lg mx-auto text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-foreground">
            Get in <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-muted-foreground text-lg font-light mb-12">
            We'd love to hear from you.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-lg mx-auto space-y-5"
          onSubmit={(e) => e.preventDefault()}
        >
          {[
            { name: "name", label: "Name", type: "text" },
            { name: "email", label: "Email", type: "email" },
          ].map((field) => (
            <div key={field.name} className="relative">
              <input
                type={field.type}
                placeholder={field.label}
                className="w-full px-6 py-4 rounded-2xl bg-card border border-border text-foreground placeholder:text-muted-foreground font-light transition-all duration-300 outline-none focus:border-primary focus:shadow-[0_0_0_3px_hsla(195,85%,50%,0.15)]"
                onFocus={() => setFocused(field.name)}
                onBlur={() => setFocused(null)}
              />
            </div>
          ))}
          <textarea
            placeholder="Message"
            rows={4}
            className="w-full px-6 py-4 rounded-2xl bg-card border border-border text-foreground placeholder:text-muted-foreground font-light transition-all duration-300 outline-none resize-none focus:border-primary focus:shadow-[0_0_0_3px_hsla(195,85%,50%,0.15)]"
          />
          <button
            type="submit"
            className="btn-glow w-full inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-primary-foreground font-medium text-lg"
            style={{ background: "var(--gradient-aqua)" }}
          >
            Send Message <Send className="w-5 h-5" />
          </button>
        </motion.form>
      </div>
    </section>
  );
};

export default ContactSection;
