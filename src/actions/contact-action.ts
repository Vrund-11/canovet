"use server";

import connectDB from "@/lib/db";
import ContactLead from "@/models/ContactLead";
import { contactSchema } from "@/schemas/contact-schema";

export async function submitContactForm(formData: FormData) {
  try {
    await connectDB();

    const rawData = {
      name: formData.get("name"),
      phone: formData.get("phone"),
      subject: formData.get("subject"),
      message: formData.get("message"),
    };

    // Validate data using Zod
    const validatedData = contactSchema.safeParse(rawData);

    if (!validatedData.success) {
      return {
        success: false,
        error: validatedData.error.issues[0].message,
      };
    }

    // Save to MongoDB
    await ContactLead.create(validatedData.data);

    return { success: true, message: "Message sent successfully!" };
  } catch (error) {
    console.error("Contact Form Error:", error);
    return { success: false, error: "Failed to send message. Please try again." };
  }
}