import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  { name: "Emily R.", text: "Dr. Mitchell made me feel so comfortable. My smile has never looked better!", rating: 5 },
  { name: "James T.", text: "The best dental experience I've ever had. Painless and professional from start to finish.", rating: 5 },
  { name: "Sophia L.", text: "Finally found a dentist I trust. The team is incredibly kind and thorough.", rating: 5 },
];

const TestimonialsSection = () => (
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
          Patient <span className="gradient-text">Reviews</span>
        </h2>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto font-light">
          Hear from our happy patients.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="glass-card p-7 relative"
          >
            <Quote className="w-8 h-8 text-primary/20 mb-4" />
            <p className="text-muted-foreground font-light text-sm leading-relaxed mb-5">"{t.text}"</p>
            <div className="flex items-center gap-1 mb-2">
              {Array.from({ length: t.rating }).map((_, j) => (
                <Star key={j} className="w-4 h-4 fill-primary text-primary" />
              ))}
            </div>
            <span className="text-sm font-semibold text-foreground">{t.name}</span>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default TestimonialsSection;
