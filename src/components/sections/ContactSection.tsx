"use client";

import { useState } from "react";
import { submitContactForm } from "@/actions/contact-action";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";

const ContactSection = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (formData: FormData) => {
    setIsSubmitting(true);
    
    const result = await submitContactForm(formData);

    if (result.success) {
      toast.success(result.message);
      setIsSubmitted(true);
    } else {
      toast.error(result.error);
    }
    
    setIsSubmitting(false);
  };

  if (isSubmitted) {
    return (
      <section id="contact" className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-brand-dark mb-4">
              Message Sent!
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Thank you for reaching out to Canovet. We have received your message and will get back to you shortly.
            </p>
            <Button
              variant="outline"
              className="rounded-full border-brand-orange text-brand-orange hover:bg-brand-orange hover:text-white"
              onClick={() => setIsSubmitted(false)}
            >
              Send Another Message
            </Button>
          </div>
        </div>
      </section>
    );
  }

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
            Have questions? We'd love to hear from you. Send us a message 
            and we'll respond as soon as possible.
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
                  <a href="mailto:hello@canovet.in" className="text-brand-blue font-medium hover:underline">
                    hello@canovet.in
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
                  <a href="tel:+919876543210" className="text-brand-blue font-medium hover:underline">
                    +91 98765 43210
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
                    Bangalore, Karnataka<br />
                    India
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Contact Form */}
          <div className="lg:col-span-2 bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
            <h3 className="font-heading text-2xl font-bold text-brand-dark mb-6">Send us a Message</h3>
            
            <form id="contact-form" action={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-gray-700">Your Name</label>
                  <Input id="name" name="name" placeholder="John Doe" required className="rounded-xl h-12 border-gray-200 focus:border-brand-blue focus:ring-brand-blue" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-medium text-gray-700">Phone Number</label>
                  <Input id="phone" name="phone" type="tel" placeholder="+91 98765 43210" required className="rounded-xl h-12 border-gray-200 focus:border-brand-blue focus:ring-brand-blue" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-medium text-gray-700">Subject</label>
                <Input id="subject" name="subject" placeholder="How can we help?" required className="rounded-xl h-12 border-gray-200 focus:border-brand-blue focus:ring-brand-blue" />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-gray-700">Message</label>
                <Textarea id="message" name="message" placeholder="Tell us more about your inquiry..." required className="min-h-[150px] rounded-xl resize-none border-gray-200 focus:border-brand-blue focus:ring-brand-blue" />
              </div>
              
              <Button type="submit" disabled={isSubmitting} className="w-full md:w-auto rounded-xl px-8 h-12 bg-brand-blue hover:bg-brand-blue/90 text-white font-semibold shadow-lg shadow-brand-blue/20">
                {isSubmitting ? "Sending..." : (
                  <>
                    Send Message <Send className="w-4 h-4 ml-2" />
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;