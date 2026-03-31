import express from "express";
import Laptop from "../models/Laptop.js";
import Employee from "../models/Employee.js";
import Vendor from "../models/Vendor.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const laptops = await Laptop.find()
      .populate("employee_id", "name")
      .populate("vendor_id", "name");

    res.json(laptops);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const { model, brand, serial_no, employee_name, vendor_name, status } =
      req.body;

    let employee = null;
    let vendor = null;

    if (employee_name) {
      employee = await Employee.findOne({ name: employee_name });

      if (!employee) {
        return res.status(404).json({
          message: "Employee not found",
        });
      }
    }

    if (vendor_name) {
      vendor = await Vendor.findOne({ name: vendor_name });

      if (!vendor) {
        return res.status(404).json({
          message: "Vendor not found",
        });
      }
    }

    const laptop = await Laptop.create({
      model,
      brand,
      serial_no,
      employee_id: employee ? employee._id : null,
      vendor_id: vendor ? vendor._id : null,
      status,
    });

    res.json({
      message: "Laptop added",
      laptop,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    await Laptop.findByIdAndDelete(req.params.id);

    res.json({
      message: "Laptop deleted",
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;