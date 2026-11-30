import mongoose from "mongoose";

const associateApplicationSchema = new mongoose.Schema({
  full_name: { type: String, required: true, trim: true, maxlength: 100 },
  phone: { type: String, required: true, trim: true, index: true },
  email: { type: String, required: true, trim: true, lowercase: true },
  profession: { type: String, required: true, trim: true },
  firm_name: { type: String, required: true, trim: true, maxlength: 150 },
  experience_years: { type: Number, required: true, min: 0, max: 80 },
  linkedin_profile: { type: String, trim: true, maxlength: 500 },
  website: { type: String, trim: true, maxlength: 500 },
  pincode: { type: String, required: true, trim: true },
  city: { type: String, required: true, trim: true, maxlength: 100 },
  state: { type: String, required: true, trim: true, maxlength: 100 },
  expertise: {
    type: [{ type: String, trim: true, maxlength: 100 }],
    required: true,
    validate: (items) => items.length > 0,
  },
}, { timestamps: true, collection: "associate_applications" });

const AssociateApplication = mongoose.model("AssociateApplication", associateApplicationSchema);
export default AssociateApplication;
