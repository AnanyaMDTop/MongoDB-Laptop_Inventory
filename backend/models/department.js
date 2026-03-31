import mongoose from "mongoose";

const departmentSchema = new mongoose.Schema(
  {
    department_name: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Department", departmentSchema);