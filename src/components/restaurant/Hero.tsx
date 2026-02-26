import { motion } from "framer-motion";
import { Phone, MapPin, ShoppingBag } from "lucide-react";
import heroImg from "@/assets/hero-food.jpg";

const Hero = () => (
  <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
    <img src={heroImg} alt="Delicious fries and burgers at Supreme Taste" className="absolute inset-0 w-full h-full object-cover" />
    <div className="absolute inset-0 bg-gradient-to-b from-charcoal/80 via-charcoal/60 to-charcoal/90" />

    <div className="relative z-10 container mx-auto px-4 text-center pt-20">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-gold text-lg md:text-xl font-semibold tracking-widest uppercase mb-4"
      >
        Supreme Taste Fries & Restaurant
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="text-5xl md:text-8xl text-primary-foreground leading-none mb-6"
      >
        Fresh. Fast.<br />
        <span className="text-gradient">Flavorful.</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="text-warm-white/70 text-lg md:text-xl max-w-lg mx-auto mb-10"
      >
        Your favorite spot for breakfast, lunch & dinner in Awka.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="flex flex-col sm:flex-row items-center justify-center gap-4"
      >
        <a href="#contact" className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-xl text-lg font-bold transition-colors">
          <ShoppingBag className="w-5 h-5" /> Order Now
        </a>
        <a href="tel:08179484411" className="flex items-center gap-2 bg-gold hover:bg-gold/90 text-accent-foreground px-8 py-4 rounded-xl text-lg font-bold transition-colors">
          <Phone className="w-5 h-5" /> Call 0817 948 4411
        </a>
        <a
          href="https://www.google.com/maps/dir/?api=1&destination=94+Arthur+Eze+Avenue+Awka"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 border-2 border-warm-white/30 hover:border-warm-white/60 text-warm-white px-8 py-4 rounded-xl text-lg font-bold transition-colors"
        >
          <MapPin className="w-5 h-5" /> Get Directions
        </a>
      </motion.div>
    </div>

    {/* Scroll indicator */}
    <motion.div
      animate={{ y: [0, 10, 0] }}
      transition={{ repeat: Infinity, duration: 2 }}
      className="absolute bottom-8 left-1/2 -translate-x-1/2 w-6 h-10 border-2 border-warm-white/40 rounded-full flex items-start justify-center p-1"
    >
      <div className="w-1.5 h-3 bg-gold rounded-full" />
    </motion.div>
  </section>
);

export default Hero;
