import { motion } from "framer-motion";
import { Accessibility, Baby, Users, Beer, Utensils, Zap, ParkingCircle } from "lucide-react";

const amenities = [
  { icon: <Accessibility className="w-6 h-6" />, label: "Wheelchair-accessible entrance, car park & toilet" },
  { icon: <Baby className="w-6 h-6" />, label: "Good for kids – Kids' menu available" },
  { icon: <Users className="w-6 h-6" />, label: "Great for groups & casual atmosphere" },
  { icon: <Beer className="w-6 h-6" />, label: "Alcohol, beer & all-you-can-eat" },
  { icon: <Utensils className="w-6 h-6" />, label: "Quick bites & full meals" },
  { icon: <Zap className="w-6 h-6" />, label: "Fast, friendly service" },
  { icon: <ParkingCircle className="w-6 h-6" />, label: "Free street & lot parking" },
];

const Amenities = () => (
  <section className="py-20 md:py-28 bg-background">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl md:text-6xl text-center mb-14">
          Amenities & <span className="text-gradient">Offerings</span>
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-4xl mx-auto">
          {amenities.map((a) => (
            <motion.div
              key={a.label}
              whileHover={{ scale: 1.02 }}
              className="flex items-center gap-4 bg-card border border-border rounded-2xl p-5"
            >
              <div className="shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                {a.icon}
              </div>
              <span className="text-sm font-medium">{a.label}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  </section>
);

export default Amenities;
