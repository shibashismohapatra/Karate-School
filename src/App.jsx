import React from "react";
import { ToastProvider } from "./context/ToastContext";
import OfferBanner from "./components/OfferBanner";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import MarqueeStrip from "./components/MarqueeStrip";
import AboutSection from "./components/AboutSection";
import ProgramsSection from "./components/ProgramsSection";
import StatsSection from "./components/StatsSection";
import ServicesSection from "./components/ServicesSection";
import TestimonialsSection from "./components/TestimonialsSection";
import TrainersSection from "./components/TrainersSection";
import AlumniSection from "./components/AlumniSection";
import GallerySection from "./components/GallerySection";
import PricingSection from "./components/PricingSection";
import FAQSection from "./components/FAQSection";
import ContactSection from "./components/ContactSection";
import BlogSection from "./components/BlogSection";
import FooterSection from "./components/FooterSection";
import ChatBot from "./components/ChatBot";
import WhatsAppButton from "./components/WhatsAppButton";

export default function App() {
  return (
    <ToastProvider>
      <div className="min-h-screen bg-dark font-inter overflow-x-hidden">
        <OfferBanner />
        <Navbar />
        <HeroSection />
        <MarqueeStrip />
        <AboutSection />
        <ProgramsSection />
        <StatsSection />
        <ServicesSection />
        <TestimonialsSection />
        <TrainersSection />
        <AlumniSection />
        <GallerySection />
        <PricingSection />
        <FAQSection />
        <ContactSection />
        <BlogSection />
        <FooterSection />
        <ChatBot />
        <WhatsAppButton />
      </div>
    </ToastProvider>
  );
}