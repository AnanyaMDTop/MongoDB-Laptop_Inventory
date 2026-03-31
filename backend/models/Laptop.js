import mongoose from "mongoose";

const laptopSchema = new mongoose.Schema(
  {
    model: {
      type: String,
      required: true,
    },
    brand: {
      type: String,
      required: true,
    },
    serial_no: {
      type: String,
      required: true,
      unique: true,
       },
    employee_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Employee",
    },
     vendor_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Vendor",
    },
    status: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Laptop", laptopSchema);