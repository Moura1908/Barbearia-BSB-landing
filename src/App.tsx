import { MotionConfig } from "framer-motion";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import WhatsAppFloat from "./components/layout/WhatsAppFloat";
import WhatsAppToast from "./components/ui/WhatsAppToast";
import Hero from "./components/sections/Hero";
import TrustBar from "./components/sections/TrustBar";
import About from "./components/sections/About";
import Services from "./components/sections/Services";
import Gallery from "./components/sections/Gallery";
import ExperienceVideo from "./components/sections/ExperienceVideo";
import Team from "./components/sections/Team";
import Testimonials from "./components/sections/Testimonials";
import Location from "./components/sections/Location";
import Faq from "./components/sections/Faq";
import FinalCta from "./components/sections/FinalCta";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <About />
        <Services />
        <Gallery />
        <ExperienceVideo />
        <Team />
        <Testimonials />
        <Location />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <WhatsAppFloat />
      <WhatsAppToast />
    </MotionConfig>
  );
}
