import { Search, CalendarCheck, Heart } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Search",
    description: "Find trusted vets, groomers, and pet shops near you with verified reviews and ratings.",
    color: "bg-brand-orange",
  },
  {
    number: "02",
    icon: CalendarCheck,
    title: "Book",
    description: "Schedule appointments instantly with real-time availability. No more endless phone calls.",
    color: "bg-brand-blue",
  },
  {
    number: "03",
    icon: Heart,
    title: "Care",
    description: "Give your pet the best care possible. Track health records and upcoming visits easily.",
    color: "bg-brand-orange",
  },
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block py-1 px-3 rounded-full bg-brand-peach text-brand-orange font-medium text-sm mb-4">
            Simple Process
          </span>
          
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-brand-dark mb-6">
            How Canovet Works
          </h2>
          
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We&apos;ve made it incredibly simple to manage your pet&apos;s health and lifestyle needs in just three steps.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gray-100 -z-10" />

          {steps.map((step) => (
            <div key={step.number} className="relative bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow text-center group">
              <div className={`w-24 h-24 mx-auto rounded-full ${step.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <step.icon className="w-10 h-10 text-white" />
              </div>
              
              <div className="inline-block px-3 py-1 rounded-full bg-gray-50 border border-gray-100 text-sm font-bold text-gray-400 mb-4">
                Step {step.number}
              </div>
              
              <h3 className="font-heading text-xl font-bold text-brand-dark mb-3">
                {step.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;