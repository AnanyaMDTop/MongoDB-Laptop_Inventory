import express from "express";
import Department from "../models/department.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const departments = await Department.find();
    res.json(departments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/", async (req, res) => {
  try {
     const { department_name } = req.body;

    const department = await Department.create({ department_name });

    res.json({ message: "Department added", department });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    await Department.findByIdAndDelete(req.params.id);
    res.json({ message: "Department deleted" });
  } catch (err) {
      res.status(500).json({ error: err.message });
  }
});

export default router;