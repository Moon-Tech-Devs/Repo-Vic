import { motion } from "framer-motion";
import { CalendarCheck } from "lucide-react";

const AppointmentSection = () => (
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
          Book an <span className="gradient-text">Appointment</span>
        </h2>
        <p className="text-muted-foreground text-lg font-light">
          Schedule your visit in just a few clicks.
        </p>
      </motion.div>

      <motion.form
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="max-w-lg mx-auto glass-card p-8 space-y-5"
        onSubmit={(e) => e.preventDefault()}
      >
        {[
          { name: "name", label: "Full Name", type: "text" },
          { name: "email", label: "Email Address", type: "email" },
          { name: "phone", label: "Phone Number", type: "tel" },
        ].map((field) => (
          <input
            key={field.name}
            type={field.type}
            placeholder={field.label}
            className="w-full px-5 py-3.5 rounded-xl bg-background border border-border text-foreground placeholder:text-muted-foreground font-light transition-all duration-300 outline-none focus:border-primary focus:shadow-[0_0_0_3px_hsla(210,70%,55%,0.15)]"
          />
        ))}
        <select className="w-full px-5 py-3.5 rounded-xl bg-background border border-border text-muted-foreground font-light transition-all duration-300 outline-none focus:border-primary focus:shadow-[0_0_0_3px_hsla(210,70%,55%,0.15)]">
          <option value="">Select Service</option>
          <option>Teeth Cleaning</option>
          <option>Whitening</option>
          <option>Orthodontics</option>
          <option>Implants</option>
          <option>General Check-up</option>
        </select>
        <input
          type="date"
          className="w-full px-5 py-3.5 rounded-xl bg-background border border-border text-muted-foreground font-light transition-all duration-300 outline-none focus:border-primary focus:shadow-[0_0_0_3px_hsla(210,70%,55%,0.15)]"
        />
        <button
          type="submit"
          className="btn-float w-full inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-primary-foreground font-medium text-lg"
          style={{ background: "var(--gradient-dental)" }}
        >
          <CalendarCheck className="w-5 h-5" /> Confirm Booking
        </button>
      </motion.form>
    </div>
  </section>
);

export default AppointmentSection;
