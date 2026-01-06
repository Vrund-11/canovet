import mongoose, { Schema, Document, Model } from "mongoose";

export interface IPartnerLead extends Document {
  businessName: string;
  ownerName: string;
  email: string;
  phone: string;
  businessType: string;
  city: string;
  message?: string;
  createdAt: Date;
}

const PartnerLeadSchema: Schema = new Schema({
  businessName: { type: String, required: true },
  ownerName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  businessType: { type: String, required: true },
  city: { type: String, required: true },
  message: { type: String },
  createdAt: { type: Date, default: Date.now },
});

const PartnerLead: Model<IPartnerLead> =
  mongoose.models.PartnerLead || mongoose.model<IPartnerLead>("PartnerLead", PartnerLeadSchema);

export default PartnerLead;
