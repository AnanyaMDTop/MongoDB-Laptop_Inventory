import mongoose from "mongoose";

const vendorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    company: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      required: true,
    },
     email: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Vendor", vendorSchema);