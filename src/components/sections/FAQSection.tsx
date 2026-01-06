import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "What is Canovet?",
    answer: "Canovet is India's growing pet care platform that connects pet parents with trusted veterinarians, groomers, pet shops, and other pet care professionals. We make it easy to discover, book, and manage all your pet care needs in one place.",
  },
  {
    question: "How do I find a vet or groomer near me?",
    answer: "Simply open the Canovet app or website, enter your location, and browse verified pet care professionals in your area. You can filter by service type, ratings, distance, and availability to find the perfect match for your pet.",
  },
  {
    question: "Is Canovet free for pet parents?",
    answer: "Yes! Canovet is completely free for pet parents. You can discover services, book appointments, and manage your pet's health records without any charges. We only charge our partner businesses a small commission on successful bookings.",
  },
  {
    question: "How do I become a partner on Canovet?",
    answer: "Simply fill out our partner registration form above with your business details. Our team will review your application and contact you within 24-48 hours to discuss the onboarding process. We verify all partners to ensure quality service for pet parents.",
  },
  {
    question: "What types of businesses can partner with Canovet?",
    answer: "We welcome veterinary clinics, pet grooming salons, pet shops and stores, dog walkers, pet boarding facilities, pet trainers, and other pet care service providers. If you offer any service that helps pets live healthier, happier lives, we'd love to have you on board!",
  },
  {
    question: "How does Canovet verify its partners?",
    answer: "All partners go through a verification process that includes document verification, license checks (for vets), and quality assessments. We also continuously monitor reviews and ratings to ensure high service standards.",
  },
  {
    question: "Can I manage my pet's health records on Canovet?",
    answer: "Yes! Canovet provides a digital pet health record feature where you can store vaccination records, prescriptions, medical history, and important dates. You'll also receive smart reminders for upcoming vaccinations and checkups.",
  },
  {
    question: "Which cities is Canovet available in?",
    answer: "We're currently expanding across major Indian cities including Bangalore, Mumbai, Delhi NCR, Hyderabad, Chennai, and Pune. We're constantly adding new cities, so if we're not in your area yet, join our waitlist and we'll notify you when we launch!",
  },
];

const FAQSection = () => {
  return (
    <section id="faq" className="py-20 md:py-28 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-peach text-brand-orange font-medium text-sm mb-6">
            <HelpCircle className="w-4 h-4" />
            <span>FAQ</span>
          </div>
          
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-brand-dark mb-6">
            Frequently Asked <span className="text-brand-orange">Questions</span>
          </h2>
          
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            Got questions? We&apos;ve got answers. If you can&apos;t find what you&apos;re looking 
            for, feel free to contact us.
          </p>
        </div>
        
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-white rounded-2xl px-6 shadow-sm border border-gray-100 data-[state=open]:border-brand-orange/30 data-[state=open]:shadow-md transition-all duration-200"
              >
                <AccordionTrigger className="text-left font-heading font-semibold text-brand-dark hover:text-brand-orange hover:no-underline py-6 text-lg">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 pb-6 text-base leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;