import { MapPin, Phone, Clock } from "lucide-react";

const Footer = () => (
  <footer className="bg-charcoal border-t border-warm-white/10 py-12">
    <div className="container mx-auto px-4">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
        <div>
          <h3 className="text-2xl text-warm-white mb-3">Supreme <span className="text-gold">Taste</span></h3>
          <p className="text-warm-white/50 text-sm">Fresh. Fast. Flavorful. Your go-to fast food destination in Awka.</p>
        </div>

        <div className="flex items-start gap-3">
          <MapPin className="w-5 h-5 text-gold shrink-0 mt-1" />
          <div>
            <h4 className="text-warm-white font-semibold mb-1" style={{ fontFamily: "Inter, sans-serif" }}>Address</h4>
            <p className="text-warm-white/50 text-sm">94 Arthur Eze Avenue, Awka 420110, Anambra (Chuckies Plaza)</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Phone className="w-5 h-5 text-gold shrink-0 mt-1" />
          <div>
            <h4 className="text-warm-white font-semibold mb-1" style={{ fontFamily: "Inter, sans-serif" }}>Phone</h4>
            <a href="tel:08179484411" className="text-warm-white/50 text-sm hover:text-gold transition-colors">0817 948 4411</a>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Clock className="w-5 h-5 text-gold shrink-0 mt-1" />
          <div>
            <h4 className="text-warm-white font-semibold mb-1" style={{ fontFamily: "Inter, sans-serif" }}>Hours</h4>
            <p className="text-warm-white/50 text-sm">Mon – Sat: 8 am – 5 pm</p>
            <p className="text-warm-white/50 text-sm">Sunday: Closed</p>
          </div>
        </div>
      </div>

      <div className="border-t border-warm-white/10 pt-6 text-center">
        <p className="text-warm-white/40 text-sm">
          © {new Date().getFullYear()} Supreme Taste Fries And Restaurant. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
