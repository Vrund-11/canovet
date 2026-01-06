import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import PetParentsSection from "@/components/sections/PetParentsSection";
import PartnersSection from "@/components/sections/PartnersSection";
import HowItWorksSection from "@/components/sections/HowItWorksSection";
import PartnerFormSection from "@/components/sections/PartnerFormSection";
import ContactSection from "@/components/sections/ContactSection";
import FAQSection from "@/components/sections/FAQSection";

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