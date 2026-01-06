"use server";

import connectDB from "@/lib/db";
import PartnerLead from "@/models/PartnerLead";
import { partnerSchema } from "@/schemas/partner-schema";

export async function submitPartnerForm(formData: FormData) {
  try {
    await connectDB();

    const rawData = {
      businessName: formData.get("businessName"),
      ownerName: formData.get("ownerName"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      businessType: formData.get("businessType"),
      city: formData.get("city"),
      message: formData.get("message"),
    };

    // Validate data using Zod
    const validatedData = partnerSchema.safeParse(rawData);

    if (!validatedData.success) {
      return {
        success: false,
        error: validatedData.error.errors[0].message,
      };
    }

    // Save to MongoDB
    await PartnerLead.create(validatedData.data);

    return { success: true, message: "Application received successfully!" };
  } catch (error) {
    console.error("Partner Form Error:", error);
    return { success: false, error: "Failed to submit application. Please try again." };
  }
}