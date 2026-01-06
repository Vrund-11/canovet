import { Button } from "@/components/ui/button";
import { ArrowRight, Star, Calendar, FileText, Shield, Dog } from "lucide-react";
import Link from "next/link";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-brand-peach">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-peach via-white to-brand-orange-light opacity-50" />
      
      {/* Decorative circles */}
      <div className="absolute top-20 right-10 w-64 h-64 rounded-full bg-brand-orange/5 blur-3xl floating-animation" />
      <div className="absolute bottom-20 left-10 w-80 h-80 rounded-full bg-brand-blue/5 blur-3xl floating-animation-delayed" />
      
      {/* Floating icons */}
      <div className="absolute top-32 left-[15%] w-16 h-16 rounded-full bg-white shadow-lg flex items-center justify-center floating-animation">
        <span className="text-2xl">🐕</span>
      </div>
      <div className="absolute top-48 right-[20%] w-14 h-14 rounded-full bg-white shadow-lg flex items-center justify-center floating-animation-delayed">
        <span className="text-xl">🐈</span>
      </div>
      <div className="absolute bottom-32 left-[25%] w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center floating-animation">
        <span className="text-lg">💉</span>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-orange-light text-brand-orange font-medium text-sm mb-6 md:animate-in md:fade-in md:slide-in-from-bottom-4 md:duration-700">
              <Star className="w-4 h-4 fill-brand-orange" />
              <span>India&apos;s Growing Pet Care Network</span>
            </div>
            
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6 md:animate-in md:fade-in md:slide-in-from-bottom-4 md:duration-700" style={{ animationDelay: "0.1s" }}>
              Your Pet&apos;s Care,{" "}
              <span className="text-brand-orange">All in One Place</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-500 mb-8 max-w-xl mx-auto lg:mx-0 md:animate-in md:fade-in md:slide-in-from-bottom-4 md:duration-700" style={{ animationDelay: "0.2s" }}>
              Canovet brings your entire pet care ecosystem together — bookings, 
              relationships, and growth in one seamless solution.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start md:animate-in md:fade-in md:slide-in-from-bottom-4 md:duration-700" style={{ animationDelay: "0.3s" }}>
              <Button size="lg" className="rounded-full bg-brand-orange hover:bg-brand-orange/90 text-white text-lg px-8 gap-2 shadow-lg shadow-brand-orange/20" asChild>
                <Link href="/#contact">
                  Coming Soon - Join Waitlist
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="rounded-full text-lg px-8 gap-2 border-2 bg-white hover:bg-gray-50 text-gray-900" asChild>
                <Link href="#partner-form">
                  Partner With Us
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12 md:animate-in md:fade-in md:slide-in-from-bottom-4 md:duration-700" style={{ animationDelay: "0.4s" }}>
              <div className="text-center lg:text-left">
                <div className="font-heading text-2xl md:text-3xl font-bold text-brand-orange">500+</div>
                <div className="text-sm text-gray-500">Pet Partners</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="font-heading text-2xl md:text-3xl font-bold text-brand-blue">10K+</div>
                <div className="text-sm text-gray-500">Happy Pets</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="font-heading text-2xl md:text-3xl font-bold text-brand-orange">20+</div>
                <div className="text-sm text-gray-500">Cities</div>
              </div>
            </div>
          </div>
          
          {/* Right content - Phone mockup */}
          <div className="relative flex justify-center lg:justify-end md:animate-in md:zoom-in md:duration-700" style={{ animationDelay: "0.2s" }}>
            <div className="relative">
              {/* Phone frame */}
              <div className="w-72 md:w-80 h-[580px] md:h-[640px] bg-gray-900 rounded-[3rem] p-3 shadow-2xl">
                <div className="w-full h-full bg-brand-peach rounded-[2.5rem] overflow-hidden relative">
                  {/* Phone notch */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-gray-900 rounded-b-2xl z-20" />
                  
                  {/* App content mockup */}
                  <div className="pt-12 px-4 h-full flex flex-col">
                    <div className="text-center mb-6">
                      <div className="w-12 h-12 rounded-full bg-brand-orange mx-auto mb-2 flex items-center justify-center text-white shadow-lg">
                        <span className="text-xl">🐾</span>
                      </div>
                      <h3 className="font-heading font-bold text-gray-900">Canovet</h3>
                    </div>
                    
                    {/* Feature cards in phone */}
                    <div className="space-y-3 flex-1">
                      <div className="bg-white rounded-2xl p-4 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow cursor-pointer">
                        <div className="w-10 h-10 rounded-xl bg-brand-orange-light flex items-center justify-center text-brand-orange">
                          <Calendar className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="font-bold text-sm text-gray-900">Book Appointment</div>
                          <div className="text-xs text-gray-500">Vet visit tomorrow</div>
                        </div>
                      </div>

                      <div className="bg-white rounded-2xl p-4 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow cursor-pointer relative">
                        {/* Floating notification */}
                        <div className="absolute -left-12 top-1/2 -translate-y-1/2 bg-white rounded-xl p-2 shadow-lg flex items-center gap-2 animate-bounce-gentle z-30">
                          <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center">
                            <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                          <div className="text-xs font-medium">
                            <div className="text-gray-900">Appointment</div>
                            <div className="text-gray-500">Confirmed!</div>
                          </div>
                        </div>

                        <div className="w-10 h-10 rounded-xl bg-brand-blue-light flex items-center justify-center text-brand-blue">
                          <FileText className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="font-bold text-sm text-gray-900">Health Records</div>
                          <div className="text-xs text-gray-500">Vaccinations up to date</div>
                        </div>
                      </div>

                      <div className="bg-white rounded-2xl p-4 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow cursor-pointer">
                        <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center text-red-500">
                          <Shield className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="font-bold text-sm text-gray-900">Trusted Partners</div>
                          <div className="text-xs text-gray-500">Verified professionals</div>
                        </div>
                      </div>

                      <div className="bg-white rounded-2xl p-4 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow cursor-pointer mt-8">
                        <div className="w-10 h-10 rounded-xl bg-brand-orange-light flex items-center justify-center text-brand-orange">
                          <Dog className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="font-bold text-sm text-gray-900">Bruno</div>
                          <div className="text-xs text-gray-500">Golden Retriever • 3 years</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;