import { Search, Calendar, FileText, Bell, Star, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const features = [
  {
    icon: Search,
    title: "Find Trusted Vets & Groomers",
    description: "Discover verified pet care professionals near you with real reviews and ratings.",
    color: "bg-brand-orange-light text-brand-orange",
  },
  {
    icon: Calendar,
    title: "Easy Booking System",
    description: "Book appointments in seconds. No more phone calls or waiting on hold.",
    color: "bg-brand-blue-light text-brand-blue",
  },
  {
    icon: FileText,
    title: "Digital Pet Records",
    description: "Keep all vaccination records, prescriptions, and health history in one place.",
    color: "bg-red-50 text-red-500",
  },
  {
    icon: Bell,
    title: "Smart Reminders",
    description: "Never miss a vaccination, grooming session, or vet checkup again.",
    color: "bg-teal-50 text-teal-600",
  },
  {
    icon: Star,
    title: "Verified Reviews",
    description: "Make informed decisions with honest reviews from fellow pet parents.",
    color: "bg-yellow-50 text-yellow-600",
  },
  {
    icon: Shield,
    title: "Safe & Secure",
    description: "Your pet's data is protected with bank-level security measures.",
    color: "bg-green-50 text-green-600",
  },
];

const PetParentsSection = () => {
  return (
    <section id="pet-parents" className="py-20 md:py-28 bg-brand-peach">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-orange-light text-brand-orange font-medium text-sm mb-6">
            <span className="text-lg">🐾</span>
            <span>For Pet Parents</span>
          </div>
          
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Why Pet Parents{" "}
            <span className="text-brand-orange">Love Canovet</span>
          </h2>
          
          <p className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto">
            Everything you need to give your furry friends the best care they deserve, 
            all at your fingertips.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-all hover:-translate-y-1 group"
            >
              <div className={`w-14 h-14 rounded-xl ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <feature.icon className="w-7 h-7" />
              </div>
              <h3 className="font-heading text-xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-500 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-16">
          <Button size="lg" className="rounded-full bg-brand-orange hover:bg-brand-orange/90 text-white px-8 shadow-lg shadow-brand-orange/20" asChild>
            <Link href="/#contact">
              Coming Soon - Join Waitlist
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PetParentsSection;