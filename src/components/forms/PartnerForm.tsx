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
import { CheckCircle, ArrowRight, Loader2 } from "lucide-react";

const businessTypes = [
  "Veterinary Clinic",
  "Pet Grooming Salon",
  "Pet Shop / Store",
  "Dog Walker",
  "Pet Boarding / Daycare",
  "Pet Trainer",
  "Other",
];

export default function PartnerForm() {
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
      <div className="max-w-2xl mx-auto text-center animate-in fade-in zoom-in duration-500 bg-white rounded-3xl p-12 shadow-xl">
        <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-12 h-12 text-green-600" />
        </div>
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-brand-dark mb-4">
          Application Received!
        </h2>
        <p className="text-lg text-gray-600 mb-8">
          Thank you for your interest in partnering with Canovet. We&apos;ve received your details and our partnership team will contact you within 24-48 hours.
        </p>
        <Button
          variant="outline"
          className="rounded-full border-brand-orange text-brand-orange hover:bg-brand-orange hover:text-white px-8 py-6 text-lg"
          onClick={() => setIsSubmitted(false)}
        >
          Submit Another Application
        </Button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-[2rem] shadow-2xl p-8 md:p-10 border border-gray-100 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-brand-orange/5 rounded-bl-[4rem] -z-0" />
      
      <div className="relative z-10">
        <div className="mb-8">
          <h3 className="font-heading text-2xl md:text-3xl font-bold text-brand-dark mb-2">Join Canovet</h3>
          <p className="text-gray-500">Fill in your details to get started</p>
        </div>
        
        <form action={handleSubmit} className="space-y-5">
          <div className="grid md:grid-cols-2 gap-5">
            <div className="space-y-2">
              <label htmlFor="businessName" className="text-sm font-bold text-gray-700">Business Name</label>
              <Input 
                id="businessName" 
                name="businessName" 
                placeholder="Pet Care Clinic" 
                required 
                className="h-12 rounded-xl border-gray-200 focus:border-brand-orange focus:ring-brand-orange/20 placeholder:text-gray-400"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="ownerName" className="text-sm font-bold text-gray-700">Owner Name</label>
              <Input 
                id="ownerName" 
                name="ownerName" 
                placeholder="Dr. Rajesh Kumar" 
                required 
                className="h-12 rounded-xl border-gray-200 focus:border-brand-orange focus:ring-brand-orange/20 placeholder:text-gray-400"
              />
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-5">
            <div className="space-y-2">
              <label htmlFor="phone" className="text-sm font-bold text-gray-700">Mobile Number</label>
              <Input 
                id="phone" 
                name="phone" 
                placeholder="+91 98765 43210" 
                required 
                className="h-12 rounded-xl border-gray-200 focus:border-brand-orange focus:ring-brand-orange/20 placeholder:text-gray-400"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-bold text-gray-700">Email Address</label>
              <Input 
                id="email" 
                name="email" 
                type="email" 
                placeholder="contact@business.com" 
                required 
                className="h-12 rounded-xl border-gray-200 focus:border-brand-orange focus:ring-brand-orange/20 placeholder:text-gray-400"
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <label htmlFor="businessType" className="text-sm font-bold text-gray-700">Business Type</label>
            <Select name="businessType" required>
              <SelectTrigger className="h-12 rounded-xl border-gray-200 bg-white focus:border-brand-orange focus:ring-brand-orange/20">
                <SelectValue placeholder="Select your business category" />
              </SelectTrigger>
              <SelectContent>
                {businessTypes.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <label htmlFor="city" className="text-sm font-bold text-gray-700">City / Location</label>
            <Input 
              id="city" 
              name="city" 
              placeholder="e.g. Indiranagar, Bangalore" 
              required 
              className="h-12 rounded-xl border-gray-200 focus:border-brand-orange focus:ring-brand-orange/20 placeholder:text-gray-400"
            />
          </div>
          
          <div className="space-y-2">
            <label htmlFor="message" className="text-sm font-bold text-gray-700">Additional Details (Optional)</label>
            <Textarea 
              id="message" 
              name="message" 
              placeholder="Tell us about your services..." 
              className="min-h-[100px] rounded-xl border-gray-200 focus:border-brand-orange focus:ring-brand-orange/20 placeholder:text-gray-400"
            />
          </div>
          
          <Button 
            type="submit" 
            className="w-full h-14 rounded-full bg-brand-dark hover:bg-gray-800 text-white text-lg font-medium shadow-xl mt-4"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Submitting Application...
              </>
            ) : (
              <>
                Partner With Us
                <ArrowRight className="w-5 h-5 ml-2" />
              </>
            )}
          </Button>
          
          <p className="text-xs text-center text-gray-400 mt-4">
            By submitting, you agree to our Terms of Service and Privacy Policy.
          </p>
        </form>
      </div>
    </div>
  );
}
