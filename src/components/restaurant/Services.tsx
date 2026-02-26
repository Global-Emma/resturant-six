import { motion } from "framer-motion";
import { Truck, Car, ShoppingBag, UtensilsCrossed, Coffee, Sun, Moon, User, PartyPopper, IceCream, ConciergeBell, CreditCard, Smartphone, Wallet } from "lucide-react";

interface ServiceCard {
  icon: React.ReactNode;
  label: string;
}

const serviceOptions: ServiceCard[] = [
  { icon: <Truck className="w-6 h-6" />, label: "Delivery" },
  { icon: <Car className="w-6 h-6" />, label: "Drive-through" },
  { icon: <ShoppingBag className="w-6 h-6" />, label: "Takeaway" },
  { icon: <UtensilsCrossed className="w-6 h-6" />, label: "Dine-in" },
];

const popularFor: ServiceCard[] = [
  { icon: <Coffee className="w-6 h-6" />, label: "Breakfast" },
  { icon: <Sun className="w-6 h-6" />, label: "Lunch" },
  { icon: <Moon className="w-6 h-6" />, label: "Dinner" },
  { icon: <User className="w-6 h-6" />, label: "Solo dining" },
];

const diningOptions: ServiceCard[] = [
  { icon: <PartyPopper className="w-6 h-6" />, label: "Catering" },
  { icon: <IceCream className="w-6 h-6" />, label: "Dessert" },
  { icon: <ConciergeBell className="w-6 h-6" />, label: "Table Service" },
];

const payments: ServiceCard[] = [
  { icon: <CreditCard className="w-6 h-6" />, label: "Credit Cards" },
  { icon: <Wallet className="w-6 h-6" />, label: "Debit Cards" },
  { icon: <Smartphone className="w-6 h-6" />, label: "NFC Mobile" },
];

const CardGroup = ({ title, items }: { title: string; items: ServiceCard[] }) => (
  <div>
    <h3 className="text-2xl md:text-3xl mb-6 text-center">{title}</h3>
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
      {items.map((item) => (
        <motion.div
          key={item.label}
          whileHover={{ y: -4 }}
          className="flex flex-col items-center gap-3 bg-card p-6 rounded-2xl border border-border hover:border-primary/40 transition-colors"
        >
          <div className="text-primary">{item.icon}</div>
          <span className="text-sm font-medium text-center">{item.label}</span>
        </motion.div>
      ))}
    </div>
  </div>
);

const Services = () => (
  <section id="services" className="py-20 md:py-28 bg-section-alt">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl md:text-6xl text-center mb-14">
          Our <span className="text-gradient">Services</span>
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          <CardGroup title="Service Options" items={serviceOptions} />
          <CardGroup title="Popular For" items={popularFor} />
          <CardGroup title="Dining Options" items={diningOptions} />
          <CardGroup title="Payment" items={payments} />
        </div>
      </motion.div>
    </div>
  </section>
);

export default Services;
