// models/LaptopAssignment.js

import mongoose from "mongoose";

const laptopAssignmentSchema = new mongoose.Schema(
  {
    laptop_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Laptop",
      required: true,
    },
    employee_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Employee",
      required: true,
    },
    assigned_date: {
      type: Date,
      required: true,
    },
    returned_date: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

export default mongoose.model(
  "LaptopAssignment",
  laptopAssignmentSchema
);