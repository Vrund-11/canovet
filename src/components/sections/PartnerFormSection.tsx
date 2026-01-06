"use client";

import { useState } from "react";
import { submitPartnerForm } from "@/actions/partner-action";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { CheckCircle } from "lucide-react";

const businessTypes = [
  "Veterinary Clinic",
  "Pet Grooming Salon",
  "Pet Shop / Store",
  "Dog Walker",
  "Pet Boarding / Daycare",
  "Pet Trainer",
  "Other",
];

const PartnerFormSection = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (formData: FormData) => {
    setIsSubmitting(true);
    
    const result = await submitPartnerForm(formData);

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
      <section id="partner-form" className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-brand-dark mb-4">
              Application Received!
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Thank you for your interest in partnering with Canovet. Our team will 
              review your application and get in touch within 24-48 hours.
            </p>
            <Button
              variant="outline"
              className="rounded-full border-brand-orange text-brand-orange hover:bg-brand-orange hover:text-white"
              onClick={() => setIsSubmitted(false)}
            >
              Submit Another Application
            </Button>
          </div>
        </div>
      </section>
    );
  }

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
          
          <div className="bg-white rounded-3xl p-8 md:p-10 shadow-xl border border-gray-100">
            <form action={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="businessName" className="text-sm font-medium text-gray-700">Business Name</label>
                  <Input id="businessName" name="businessName" placeholder="Happy Paws Clinic" required className="rounded-xl h-12 border-gray-200 focus:border-brand-orange focus:ring-brand-orange" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="ownerName" className="text-sm font-medium text-gray-700">Owner Name</label>
                  <Input id="ownerName" name="ownerName" placeholder="Dr. Rajesh Kumar" required className="rounded-xl h-12 border-gray-200 focus:border-brand-orange focus:ring-brand-orange" />
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-gray-700">Email Address</label>
                  <Input id="email" name="email" type="email" placeholder="contact@happypaws.com" required className="rounded-xl h-12 border-gray-200 focus:border-brand-orange focus:ring-brand-orange" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-medium text-gray-700">Phone Number</label>
                  <Input id="phone" name="phone" type="tel" placeholder="+91 98765 43210" required className="rounded-xl h-12 border-gray-200 focus:border-brand-orange focus:ring-brand-orange" />
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="businessType" className="text-sm font-medium text-gray-700">Business Type</label>
                  <Select name="businessType" required>
                    <SelectTrigger className="rounded-xl h-12 border-gray-200 focus:border-brand-orange focus:ring-brand-orange">
                      <SelectValue placeholder="Select business type" />
                    </SelectTrigger>
                    <SelectContent className="bg-white text-gray-900">
                      {businessTypes.map((type) => (
                        <SelectItem key={type} value={type} className="focus:bg-gray-100 focus:text-gray-900 cursor-pointer">
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label htmlFor="city" className="text-sm font-medium text-gray-700">City</label>
                  <Input id="city" name="city" placeholder="Bangalore" required className="rounded-xl h-12 border-gray-200 focus:border-brand-orange focus:ring-brand-orange" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-gray-700">Additional Information (Optional)</label>
                <Textarea id="message" name="message" placeholder="Tell us more about your services..." className="min-h-[100px] rounded-xl resize-none border-gray-200 focus:border-brand-orange focus:ring-brand-orange" />
              </div>
              
              <Button type="submit" disabled={isSubmitting} size="lg" className="w-full rounded-xl h-14 text-lg bg-brand-orange hover:bg-brand-orange/90 text-white shadow-lg shadow-brand-orange/20">
                {isSubmitting ? "Submitting..." : "Submit Application"}
              </Button>
              
              <p className="text-xs text-center text-gray-500 mt-4">
                By submitting this form, you agree to our Terms of Service and Privacy Policy.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnerFormSection;