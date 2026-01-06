import { Button } from "@/components/ui/button";
import { ArrowRight, TrendingUp, Users, Wallet, Calendar, BarChart, Award } from "lucide-react";
import Link from "next/link";

const benefits = [
  {
    icon: Users,
    title: "More Customers",
    description: "Get discovered by verified pet parents actively looking for services in your area.",
    badge: "Increase footfall by 40%",
  },
  {
    icon: TrendingUp,
    title: "Zero Marketing Cost",
    description: "We handle all promotion and visibility. Focus on what you do best — caring for pets.",
    badge: "Save ₹20K+/month",
  },
  {
    icon: Calendar,
    title: "Easy Booking System",
    description: "Manage appointments digitally. No more missed calls or double bookings.",
    badge: "Reduce no-shows by 60%",
  },
  {
    icon: Wallet,
    title: "On-time Payments",
    description: "Transparent and reliable settlements. Get paid on schedule, every time.",
    badge: "Weekly payouts",
  },
  {
    icon: BarChart,
    title: "Business Insights",
    description: "Track your performance with detailed analytics and growth recommendations.",
    badge: "Data-driven growth",
  },
  {
    icon: Award,
    title: "Build Your Reputation",
    description: "Collect reviews, showcase your expertise, and become a trusted name locally.",
    badge: "Verified badge",
  },
];

const PartnersSection = () => {
  return (
    <section id="partners" className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-blue-light text-brand-blue font-medium text-sm mb-6">
            <span className="text-lg">🏪</span>
            <span>For Business Partners</span>
          </div>
          
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Grow Your Pet Care{" "}
            <span className="text-brand-blue">Business</span>
          </h2>
          
          <p className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto">
            Join India's fastest-growing pet care network. Whether you're a vet, groomer, 
            or pet shop — we help you reach more customers.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={benefit.title}
              className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-all group"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="w-14 h-14 rounded-xl bg-brand-blue flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg shadow-brand-blue/20">
                  <benefit.icon className="w-7 h-7 text-white" />
                </div>
                <span className="inline-block px-3 py-1 rounded-full bg-green-50 text-green-600 text-xs font-bold">
                  {benefit.badge}
                </span>
              </div>
              
              <h3 className="font-heading text-xl font-bold text-gray-900 mb-3">
                {benefit.title}
              </h3>
              <p className="text-gray-500 leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-16">
          <Button size="lg" className="rounded-full bg-brand-blue hover:bg-brand-blue/90 text-white px-8 shadow-lg shadow-brand-blue/20" asChild>
            <Link href="#partner-form">
              Register Your Business
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;