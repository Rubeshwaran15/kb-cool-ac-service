import React, { useState } from "react";
import { MotionConfig, motion, useScroll, useSpring } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Pricing from "./components/Pricing";
import WhyChooseUs from "./components/WhyChooseUs";
import BookingForm from "./components/BookingForm";
import Reviews from "./components/Reviews";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import BookingPopupModal from "./components/BookingPopupModal";
import ScrollReveal from "./components/ScrollReveal";

export default function App() {
  const [selectedService, setSelectedService] = useState("");
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001
  });

  const handleSelectService = (serviceTitle) => {
    setSelectedService(serviceTitle);
    const bookingEl = document.getElementById("booking");
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      {/* Subtle Top Scroll Progress Bar */}
      <motion.div
        style={{
          scaleX,
          transformOrigin: "0%",
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          height: 3,
          background: "linear-gradient(90deg, #079DB8, #37C5D5)",
          zIndex: 100
        }}
        aria-hidden="true"
      />

      <Navbar />
      <main>
        {/* Hero stays instant above the fold for fast load */}
        <ScrollReveal immediate><Hero /></ScrollReveal>

        {/* Each section smoothly glides upward on scroll */}
        <ScrollReveal><About /></ScrollReveal>
        <ScrollReveal><Services onSelectService={handleSelectService} /></ScrollReveal>
        <ScrollReveal><Pricing /></ScrollReveal>
        <ScrollReveal><WhyChooseUs /></ScrollReveal>
        <ScrollReveal><BookingForm preselectedService={selectedService} /></ScrollReveal>
        <ScrollReveal><Reviews /></ScrollReveal>
        <ScrollReveal><FAQ /></ScrollReveal>
        <ScrollReveal><Contact /></ScrollReveal>
      </main>
      <Footer />
      <FloatingWhatsApp />
      <BookingPopupModal />
    </MotionConfig>
  );
}
