import { Heart, Users, MapPin, Sparkles } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="about" className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-blue-light text-brand-blue font-medium text-sm mb-6">
            <Sparkles className="w-4 h-4" />
            <span>About Canovet</span>
          </div>
          
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Making Pet Care{" "}
            <span className="text-brand-orange">Simple & Accessible</span>
          </h2>
          
          <p className="text-lg md:text-xl text-gray-500 mb-16 max-w-3xl mx-auto">
            We&apos;re on a mission to revolutionize pet care in India. Canovet connects loving 
            pet parents with trusted veterinarians, groomers, and pet care professionals — 
            making quality care accessible, transparent, and stress-free.
          </p>
          
          <div className="grid md:grid-cols-3 gap-12">
            <div className="group">
              <div className="w-16 h-16 rounded-2xl bg-brand-orange mx-auto mb-6 flex items-center justify-center transform group-hover:scale-110 transition-transform shadow-lg shadow-brand-orange/20">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-heading text-xl font-bold text-gray-900 mb-3">Pet-First Approach</h3>
              <p className="text-gray-500 leading-relaxed">
                Every decision we make puts the wellbeing of pets at the center. 
                Happy pets, happy families.
              </p>
            </div>
            
            <div className="group">
              <div className="w-16 h-16 rounded-2xl bg-brand-blue mx-auto mb-6 flex items-center justify-center transform group-hover:scale-110 transition-transform shadow-lg shadow-brand-blue/20">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-heading text-xl font-bold text-gray-900 mb-3">Trusted Network</h3>
              <p className="text-gray-500 leading-relaxed">
                We verify every partner to ensure your furry friends 
                receive care from qualified professionals.
              </p>
            </div>
            
            <div className="group">
              <div className="w-16 h-16 rounded-2xl bg-brand-orange mx-auto mb-6 flex items-center justify-center transform group-hover:scale-110 transition-transform shadow-lg shadow-brand-orange/20">
                <MapPin className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-heading text-xl font-bold text-gray-900 mb-3">Local Focus</h3>
              <p className="text-gray-500 leading-relaxed">
                Building strong local pet care communities across India, 
                one neighborhood at a time.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;