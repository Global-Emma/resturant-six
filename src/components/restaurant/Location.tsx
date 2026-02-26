import { motion } from "framer-motion";
import { MapPin, Navigation, ParkingCircle } from "lucide-react";

const Location = () => (
  <section id="location" className="py-20 md:py-28 bg-background">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl md:text-6xl text-center mb-14">
          Find <span className="text-gradient">Us</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <div className="rounded-2xl overflow-hidden border border-border h-[350px] md:h-auto">
            <iframe
              title="Supreme Taste location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.8!2d7.0731!3d6.2106!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTInMzguMiJOIDfCsDA0JzIzLjIiRQ!5e0!3m2!1sen!2sng!4v1"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 350 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="flex flex-col gap-5">
            <div className="bg-card border border-border rounded-2xl p-6 flex items-start gap-4">
              <div className="shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-semibold text-lg mb-1" style={{ fontFamily: "Inter, sans-serif" }}>Address</h4>
                <p className="text-muted-foreground">94 Arthur Eze Avenue, Awka 420110, Anambra</p>
                <p className="text-muted-foreground text-sm mt-1">Located in Chuckies Plaza</p>
                <p className="text-muted-foreground text-xs mt-1">Plus Code: 63C8+5M Awka</p>
              </div>
            </div>

            <div className="bg-card border border-border rounded-2xl p-6 flex items-start gap-4">
              <div className="shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <ParkingCircle className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-semibold text-lg mb-1" style={{ fontFamily: "Inter, sans-serif" }}>Parking</h4>
                <p className="text-muted-foreground">Free street parking</p>
                <p className="text-muted-foreground">Free parking lot</p>
              </div>
            </div>

            <a
              href="https://www.google.com/maps/dir/?api=1&destination=94+Arthur+Eze+Avenue+Awka"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-4 rounded-xl font-bold text-lg hover:bg-primary/90 transition-colors"
            >
              <Navigation className="w-5 h-5" /> Get Directions
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

export default Location;
