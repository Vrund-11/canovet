import mongoose, { Schema, Document, Model } from "mongoose";

export interface IContactLead extends Document {
  name: string;
  phone: string;
  subject: string;
  message: string;
  createdAt: Date;
}

const ContactLeadSchema: Schema = new Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  subject: { type: String, required: true },
  message: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

const ContactLead: Model<IContactLead> =
  mongoose.models.ContactLead || mongoose.model<IContactLead>("ContactLead", ContactLeadSchema);

export default ContactLead;