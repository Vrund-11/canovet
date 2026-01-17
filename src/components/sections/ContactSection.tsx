import { Mail, Phone, MapPin } from "lucide-react";
import ContactForm from "@/components/forms/ContactForm";

const ContactSection = () => {
  return (
    <section id="contact" className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-blue/10 text-brand-blue font-medium text-sm mb-6">
            <Mail className="w-4 h-4" />
            <span>Get In Touch</span>
          </div>
          
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-brand-dark mb-6">
            Contact <span className="text-brand-blue">Us</span>
          </h2>
          
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            Have questions? We&apos;d love to hear from you. Send us a message 
            and we&apos;ll respond as soon as possible.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-orange flex items-center justify-center flex-shrink-0 shadow-md">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-brand-dark mb-1">Email Us</h3>
                  <p className="text-gray-500 text-sm">For general inquiries</p>
                  <a 
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=canovet.business@gmail.com" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-blue font-medium hover:underline"
                  >
                    canovet.business@gmail.com
                  </a>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-blue flex items-center justify-center flex-shrink-0 shadow-md">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-brand-dark mb-1">Call Us</h3>
                  <p className="text-gray-500 text-sm">Mon-Sat, 9am-6pm IST</p>
                  <a href="tel:+917008410996" className="text-brand-blue font-medium hover:underline">
                    +91 70084 10996
                  </a>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-peach flex items-center justify-center flex-shrink-0 shadow-md">
                  <MapPin className="w-6 h-6 text-brand-orange" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-brand-dark mb-1">Location</h3>
                  <p className="text-gray-500 text-sm">
                    Ahmedabad, Gujarat<br />
                    India
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;