import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema({
  coverImage: { type: String, required: true },
  img: { type: String, required: true },
  serviceName: { type: String, required: true },
  desc: { type  : String, required: true },
  detailedDesc: { type: String, required: true },
});

// Use singular 'service' for both model and models
export const Service =
  mongoose.models.service || mongoose.model("service", serviceSchema);