import { motion } from "framer-motion";
import { Star } from "lucide-react";

const About = () => (
  <section id="about" className="py-20 md:py-28 bg-background">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl mx-auto text-center"
      >
        <h2 className="text-4xl md:text-6xl mb-2">About <span className="text-gradient">Us</span></h2>
        <div className="flex items-center justify-center gap-1 mb-6">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className={`w-5 h-5 ${i < 3 ? "fill-gold text-gold" : "text-muted-foreground"}`} />
          ))}
          <span className="text-muted-foreground ml-2 text-sm">3.2 (72 reviews)</span>
        </div>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Supreme Taste Fries And Restaurant is your go-to fast food destination in Awka, serving delicious meals in a casual and welcoming environment. Whether you're dining in, grabbing a quick bite, or ordering delivery, we make every meal satisfying.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {["Fast Food", "Breakfast", "Lunch", "Dinner", "Family Friendly"].map((tag) => (
            <span key={tag} className="bg-section-alt text-foreground px-4 py-2 rounded-full text-sm font-medium">
              {tag}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  </section>
);

export default About;
