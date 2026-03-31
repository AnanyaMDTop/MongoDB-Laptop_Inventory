import express from "express";
import Employee from "../models/Employee.js";
import Department from "../models/department.js";

const router = express.Router();

// Get all employees


// Get employee by ID
router.get("/", async (req, res) => {
  try {
    const employees = await Employee.find().populate("department_id");
    res.json(employees);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add new employee
router.post("/", async (req, res) => {
  try {
    const { name, department_name, email } = req.body;

    const department = await Department.findOne({
      department_name: department_name,
    });

    if (!department) {
      return res.status(404).json({
        message: "Department not found",
      });
    }

    const employee = await Employee.create({
      name,
      department_id: department._id,
      email,
    });

    res.json({
      message: "Employee added successfully",
      employee,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete employee by employee ID
router.delete("/:id", async (req, res) => {
  try {
    const deletedEmployee = await Employee.findByIdAndDelete(req.params.id);

    if (!deletedEmployee) {
      return res.status(404).json({
        message: "Employee not found",
      });
    }

    res.json({
      message: "Employee deleted successfully",
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;