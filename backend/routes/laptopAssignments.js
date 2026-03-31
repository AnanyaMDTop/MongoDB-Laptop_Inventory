// routes/laptopAssignments.js

import express from "express";
import LaptopAssignment from "../models/LaptopAssignment.js";
import Laptop from "../models/Laptop.js";
import Employee from "../models/Employee.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const assignments = await LaptopAssignment.find()
      .populate("laptop_id", "serial_no model brand")
      .populate("employee_id", "name");

    res.json(assignments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const {
      serial_no,
      employee_name,
      assigned_date,
      returned_date,
    } = req.body;

    const laptop = await Laptop.findOne({ serial_no });

    if (!laptop) {
      return res.status(404).json({
        message: "Laptop not found",
      });
    }

    const employee = await Employee.findOne({ name: employee_name });

    if (!employee) {
      return res.status(404).json({
        message: "Employee not found",
      });
    }

    const assignment = await LaptopAssignment.create({
      laptop_id: laptop._id,
      employee_id: employee._id,
      assigned_date,
      returned_date: returned_date || null,
    });

    res.json({
      message: "Laptop assignment added",
      assignment,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    await LaptopAssignment.findByIdAndDelete(req.params.id);

    res.json({
      message: "Laptop assignment deleted",
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;