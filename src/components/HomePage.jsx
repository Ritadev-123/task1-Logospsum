import React from "react";
import WhyHireSection from "./WhyHireSection";
import TechnologySection from "./TechnologySection";
import AccordianDetailSection from "./AccordianDetailSection";
import TrustSection from "./TrustSection";
import HiringProcessSection from "./HiringProcessSection";
import UserGuideSection from "./UserGuideSection";
import TestimonialsSection from "./TestimonialsSection";
import Footer from "./Footer";
import { Navbar } from "./Navbar";
import HeroSection from "./HeroSection";

const HomePage = () => {
  return (
    <div className="h-screen">
      <Navbar />
      <HeroSection />
      <WhyHireSection />
      <TechnologySection />
      <AccordianDetailSection />
      <TrustSection />
      <HiringProcessSection />
      <UserGuideSection />
      <TestimonialsSection />
      <Footer />
    </div>
  );
};

export default HomePage;
