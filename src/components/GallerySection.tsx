import { motion } from "framer-motion";
import { useState } from "react";

const items = [
  { title: "Aurora Interface", color: "hsl(195 85% 60%)" },
  { title: "Crystal Dashboard", color: "hsl(180 70% 50%)" },
  { title: "Liquid Forms", color: "hsl(200 80% 55%)" },
  { title: "Glass Widgets", color: "hsl(190 75% 52%)" },
  { title: "Aqua Panels", color: "hsl(185 80% 48%)" },
  { title: "Sky Modals", color: "hsl(205 75% 58%)" },
];

const GallerySection = () => {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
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
            Visual <span className="gradient-text">Preview</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto font-light">
            Hover to explore the depth within each element.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass-card aspect-[4/3] relative overflow-hidden cursor-pointer group"
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            >
              {/* Gradient fill */}
              <div
                className="absolute inset-0 opacity-20 transition-opacity duration-500 group-hover:opacity-40"
                style={{
                  background: `radial-gradient(circle at 50% 50%, ${item.color}, transparent 70%)`,
                }}
              />
              {/* Glass reflection */}
              <div className="absolute inset-x-0 top-0 h-1/2 opacity-10 group-hover:opacity-20 transition-opacity duration-500"
                style={{ background: "linear-gradient(to bottom, hsla(0,0%,100%,0.8), transparent)" }} />
              {/* Label */}
              <div className="absolute inset-0 flex items-end p-6">
                <motion.span
                  className="text-foreground font-semibold text-lg"
                  animate={{ y: hovered === i ? 0 : 8, opacity: hovered === i ? 1 : 0.7 }}
                  transition={{ duration: 0.3 }}
                >
                  {item.title}
                </motion.span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
