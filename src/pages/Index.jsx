import Navbar from "@/components/landing/Navbar";
import ScrollProgress from "@/components/landing/ScrollProgress";
import HeroSection from "@/components/landing/HeroSection";
import ExperienceRibbon from "@/components/landing/ExperienceRibbon";
import AboutSection from "@/components/landing/AboutSection";
import RoomsSection from "@/components/landing/RoomsSection";
import AmenitiesSection from "@/components/landing/AmenitiesSection";
import GallerySection from "@/components/landing/GallerySection";
import WhyChooseSection from "@/components/landing/WhyChooseSection";
import LocationSection from "@/components/landing/LocationSection";
import TestimonialsSection from "@/components/landing/TestimonialsSection";
import BookingCtaSection from "@/components/landing/BookingCtaSection";
import LandingFooter from "@/components/landing/LandingFooter";

const Index = () => {
  return (
    <div className="min-h-screen bg-[#F5F2EB] text-[#1C241E] selection:bg-[#2C4C32] selection:text-white">
      <ScrollProgress />
      <Navbar />
      <main>
        <HeroSection />
        <ExperienceRibbon />
        <AboutSection />
        <RoomsSection />
        <AmenitiesSection />
        <GallerySection />
        <WhyChooseSection />
        <LocationSection />
        <TestimonialsSection />
        <BookingCtaSection />
      </main>
      <LandingFooter />
    </div>
  );
};

export default Index;
