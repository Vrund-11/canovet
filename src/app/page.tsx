import dynamic from "next/dynamic";
import HeroSection from "@/components/sections/HeroSection";

// Dynamically import below-the-fold sections
const AboutSection = dynamic(() => import("@/components/sections/AboutSection"));
const PetParentsSection = dynamic(() => import("@/components/sections/PetParentsSection"));
const PartnersSection = dynamic(() => import("@/components/sections/PartnersSection"));
const HowItWorksSection = dynamic(() => import("@/components/sections/HowItWorksSection"));
const PartnerFormSection = dynamic(() => import("@/components/sections/PartnerFormSection"));
const ContactSection = dynamic(() => import("@/components/sections/ContactSection"));
const FAQSection = dynamic(() => import("@/components/sections/FAQSection"));

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <HeroSection />
      <AboutSection />
      <PetParentsSection />
      <PartnersSection />
      <HowItWorksSection />
      <PartnerFormSection />
      <ContactSection />
      <FAQSection />
    </main>
  );
}