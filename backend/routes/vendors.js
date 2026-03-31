import express from "express";
import Vendor from "../models/Vendor.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const vendors = await Vendor.find();
    res.json(vendors);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
router.post("/", async (req, res) => {
  try {
    const { name, company, phone, email } = req.body;

    const vendor = await Vendor.create({
      name,
      company,
      phone,
      email,
    });

    res.json({ message: "Vendor added", vendor });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
router.delete("/:id", async (req, res) => {
  try {
    await Vendor.findByIdAndDelete(req.params.id);
    res.json({ message: "Vendor deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;