import Navbar from "@/components/restaurant/Navbar";
import Hero from "@/components/restaurant/Hero";
import About from "@/components/restaurant/About";
import Services from "@/components/restaurant/Services";
import Amenities from "@/components/restaurant/Amenities";
import Hours from "@/components/restaurant/Hours";
import Location from "@/components/restaurant/Location";
import Contact from "@/components/restaurant/Contact";
import Footer from "@/components/restaurant/Footer";
import WhatsAppButton from "@/components/restaurant/WhatsAppButton";

const Index = () => (
  <>
    <Navbar />
    <main>
      <Hero />
      <About />
      <Services />
      <Amenities />
      <Hours />
      <Location />
      <Contact />
    </main>
    <Footer />
    <WhatsAppButton />
  </>
);

export default Index;
