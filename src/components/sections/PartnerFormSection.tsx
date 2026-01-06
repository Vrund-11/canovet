import PartnerForm from "@/components/forms/PartnerForm";

const PartnerFormSection = () => {
  return (
    <section id="partner-form" className="py-20 md:py-28 bg-brand-peach/30 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-20 right-10 w-64 h-64 rounded-full bg-brand-orange/5 blur-3xl" />
      <div className="absolute bottom-20 left-10 w-80 h-80 rounded-full bg-brand-blue/5 blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-brand-orange font-medium text-sm mb-6 shadow-sm">
              <span className="text-lg">🤝</span>
              <span>Partner Registration</span>
            </div>
            
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-brand-dark mb-6">
              Expand Your Pet Care{" "}
              <span className="text-brand-orange">Business</span>
            </h2>
            
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
              Join the Canovet network and reach thousands of pet parents in your city. 
              Fill out the form below to get started.
            </p>
          </div>
          
          <div className="w-full">
            <PartnerForm />
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnerFormSection;