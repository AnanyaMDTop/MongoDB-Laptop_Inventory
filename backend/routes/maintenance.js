// routes/maintenance.js

import express from "express";
import Maintenance from "../models/Maitenance.js";
import Laptop from "../models/Laptop.js";
import Vendor from "../models/Vendor.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const maintenance = await Maintenance.find()
      .populate("laptop_id", "serial_no model brand status")
      .populate("vendor_id", "name");

    res.json(maintenance);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const {
      serial_no,
      vendor_name,
      issue_description,
      maintenance_date,
      status,
    } = req.body;

    const laptop = await Laptop.findOne({ serial_no });

    if (!laptop) {
      return res.status(404).json({
        message: "Laptop not found",
      });
    }

    const vendor = await Vendor.findOne({ name: vendor_name });

    if (!vendor) {
      return res.status(404).json({
        message: "Vendor not found",
      });
    }

    const maintenance = await Maintenance.create({
      laptop_id: laptop._id,
      vendor_id: vendor._id,
      issue_description,
      maintenance_date,
      status,
    });

    laptop.status = status;
    await laptop.save();

    res.json({
      message: "Maintenance record added",
      maintenance,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    await Maintenance.findByIdAndDelete(req.params.id);

    res.json({
      message: "Maintenance entry deleted",
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;