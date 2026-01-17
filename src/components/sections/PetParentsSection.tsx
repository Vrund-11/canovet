import { Shield, Scissors, FileText, Stethoscope } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const features = [
  {
    icon: Stethoscope,
    title: "Verified Vet Consultations",
    description: "Trusted local vets with transparent pricing.",
    color: "bg-brand-blue-light text-brand-blue",
  },
  {
    icon: Scissors,
    title: "Grooming at Your Convenience",
    description: "Book reliable groomers without calling multiple shops.",
    color: "bg-brand-orange-light text-brand-orange",
  },
  {
    icon: FileText,
    title: "Pet Health Records (Coming Soon)",
    description: "All vaccinations, prescriptions, and reports in one place.",
    color: "bg-red-50 text-red-500",
  },
  {
    icon: Shield,
    title: "Insurance & Wellness Plans (Coming Soon)",
    description: "Affordable protection for unexpected vet expenses.",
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
            Everything Your Pet Needs,{" "}
            <span className="text-brand-orange">Without the Hassle</span>
          </h2>
          
          <p className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto">
            Canovet simplifies pet care so you can focus on the love.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto">
          {features.map((feature ) => (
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
              👉 Join the Pet Parents Waitlist
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PetParentsSection;