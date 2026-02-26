import { motion } from "framer-motion";
import { Clock } from "lucide-react";

const hours = [
  { day: "Monday", time: "8 am – 5 pm" },
  { day: "Tuesday", time: "8 am – 5 pm" },
  { day: "Wednesday", time: "8 am – 5 pm" },
  { day: "Thursday", time: "8 am – 5 pm" },
  { day: "Friday", time: "8 am – 5 pm" },
  { day: "Saturday", time: "8 am – 5 pm" },
  { day: "Sunday", time: "Closed" },
];

const Hours = () => {
  const today = new Date().toLocaleDateString("en-US", { weekday: "long" });

  return (
    <section id="hours" className="py-20 md:py-28 bg-section-alt">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-md mx-auto"
        >
          <h2 className="text-4xl md:text-6xl text-center mb-10">
            Opening <span className="text-gradient">Hours</span>
          </h2>
          <div className="bg-card border border-border rounded-2xl overflow-hidden">
            <div className="flex items-center gap-3 bg-charcoal text-warm-white px-6 py-4">
              <Clock className="w-5 h-5 text-gold" />
              <span className="font-semibold">Weekly Schedule</span>
            </div>
            {hours.map((h) => (
              <div
                key={h.day}
                className={`flex items-center justify-between px-6 py-3 border-b border-border last:border-0 ${h.day === today ? "bg-primary/5" : ""}`}
              >
                <span className={`font-medium ${h.day === today ? "text-primary" : ""}`}>
                  {h.day} {h.day === today && <span className="text-xs text-gold ml-1">Today</span>}
                </span>
                <span className={h.time === "Closed" ? "text-primary font-semibold" : "text-muted-foreground"}>
                  {h.time}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hours;
