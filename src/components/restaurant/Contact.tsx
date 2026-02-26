import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, MessageCircle, Send } from "lucide-react";

const Contact = () => {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hi, I'm ${form.name}. ${form.message} (Phone: ${form.phone})`;
    window.open(`https://wa.me/2348179484411?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-charcoal">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-6xl text-center text-warm-white mb-4">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <p className="text-warm-white/60 text-center mb-12 max-w-md mx-auto">
            Have a question or want to place an order? Reach out to us!
          </p>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Quick actions */}
            <div className="flex flex-col gap-4">
              <a
                href="tel:08179484411"
                className="flex items-center gap-4 bg-warm-white/10 hover:bg-warm-white/15 border border-warm-white/10 rounded-2xl p-6 transition-colors"
              >
                <div className="w-14 h-14 rounded-xl bg-primary flex items-center justify-center">
                  <Phone className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h4 className="text-warm-white font-semibold text-lg" style={{ fontFamily: "Inter, sans-serif" }}>Call Us</h4>
                  <p className="text-warm-white/60">0817 948 4411</p>
                </div>
              </a>

              <a
                href="https://wa.me/2348179484411"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 bg-warm-white/10 hover:bg-warm-white/15 border border-warm-white/10 rounded-2xl p-6 transition-colors"
              >
                <div className="w-14 h-14 rounded-xl bg-[hsl(142,70%,45%)] flex items-center justify-center">
                  <MessageCircle className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h4 className="text-warm-white font-semibold text-lg" style={{ fontFamily: "Inter, sans-serif" }}>WhatsApp</h4>
                  <p className="text-warm-white/60">Chat with us instantly</p>
                </div>
              </a>
            </div>

            {/* Contact form */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <input
                type="text"
                placeholder="Your Name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="bg-warm-white/10 border border-warm-white/10 rounded-xl px-5 py-4 text-warm-white placeholder:text-warm-white/40 focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="bg-warm-white/10 border border-warm-white/10 rounded-xl px-5 py-4 text-warm-white placeholder:text-warm-white/40 focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <textarea
                placeholder="Your Message"
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="bg-warm-white/10 border border-warm-white/10 rounded-xl px-5 py-4 text-warm-white placeholder:text-warm-white/40 focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              />
              <button
                type="submit"
                className="flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-4 rounded-xl font-bold text-lg transition-colors"
              >
                <Send className="w-5 h-5" /> Send via WhatsApp
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
