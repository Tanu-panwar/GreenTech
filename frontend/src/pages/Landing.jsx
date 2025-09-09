import React from "react";
import HeroSection from "../components/HeroSection";
import FeaturesSection from "../components/FeaturesSection";
import CommunitySection from "../components/CommunitySection";
import AboutUsSection from "../components/AboutusSection";
import ContactUsSection from "../components/ContactusSection";

const Landing = () => {
  return (
    <div>
      <HeroSection />
        <AboutUsSection />
      <FeaturesSection />
      <CommunitySection />
        <ContactUsSection />
    </div>
  );
};

export default Landing;
