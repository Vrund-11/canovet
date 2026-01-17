"use client";

import { useState } from "react";
import { submitContactForm } from "@/actions/contact-action";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Send, CheckCircle, Loader2 } from "lucide-react";

export default function ContactForm() {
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
      <div className="max-w-2xl mx-auto text-center animate-in fade-in zoom-in duration-500">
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
    );
  }

  return (
    <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
      <h3 className="font-heading text-2xl font-bold text-brand-dark mb-6">Send a Message</h3>
      
      <form action={handleSubmit} className="space-y-4">
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-bold text-gray-700">Full Name</label>
            <Input 
              id="name" 
              name="name" 
              placeholder="John Doe" 
              required 
              className="rounded-xl border-gray-200 focus:border-brand-orange focus:ring-brand-orange/20 placeholder:text-gray-400"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-bold text-gray-700">Email Address</label>
            <Input 
              id="email" 
              name="email" 
              type="email" 
              placeholder="john@example.com" 
              required 
              className="rounded-xl border-gray-200 focus:border-brand-orange focus:ring-brand-orange/20 placeholder:text-gray-400"
            />
          </div>
        </div>
        
        <div className="space-y-2">
          <label htmlFor="phone" className="text-sm font-bold text-gray-700">Phone Number</label>
          <Input 
            id="phone" 
            name="phone" 
            placeholder="+91 98765 43210" 
            required 
            className="rounded-xl border-gray-200 focus:border-brand-orange focus:ring-brand-orange/20 placeholder:text-gray-400"
          />
        </div>
        
        <div className="space-y-2">
          <label htmlFor="subject" className="text-sm font-bold text-gray-700">Subject</label>
          <Input 
            id="subject" 
            name="subject" 
            placeholder="How can we help?" 
            required 
            className="rounded-xl border-gray-200 focus:border-brand-orange focus:ring-brand-orange/20 placeholder:text-gray-400"
          />
        </div>
        
        <div className="space-y-2">
          <label htmlFor="message" className="text-sm font-bold text-gray-700">Message</label>
          <Textarea 
            id="message" 
            name="message" 
            placeholder="Tell us more about your inquiry..." 
            className="min-h-[120px] rounded-xl border-gray-200 focus:border-brand-orange focus:ring-brand-orange/20 placeholder:text-gray-400"
            required
          />
        </div>
        
        <Button 
          type="submit" 
          className="w-full h-12 rounded-xl bg-brand-orange hover:bg-brand-orange/90 text-white text-lg font-medium shadow-lg shadow-brand-orange/20 mt-4"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              Sending...
            </>
          ) : (
             <>
              Send Message
              <Send className="w-5 h-5 ml-2" />
            </>
          )}
        </Button>
      </form>
    </div>
  );
}
