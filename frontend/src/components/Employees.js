import React, { useEffect, useState } from "react";
import api from "../api/api";

export default function Employees() {
  const [list, setList] = useState([]);
  const [form, setForm] = useState({
    name: "",
    department_name: "",
    email: "",
  });

  const load = async () => {
    try {
      const res = await api.get("/employees");
      setList(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load employees");
    }
  };

  useEffect(() => {
    load();
  }, []);

  const submit = async () => {
    try {
      await api.post("/employees", form);

      setForm({
        name: "",
        department_name: "",
        email: "",
      });

      load();
    } catch (err) {
      console.error(err);
      alert(
        err.response?.data?.message ||
          err.response?.data?.error ||
          "Error adding employee"
      );
    }
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this employee?")) return;

    try {
      await api.delete(`/employees/${id}`);
      load();
    } catch (err) {
      console.error(err);
      alert("Error deleting employee");
    }
  };

  return (
    <div className="card">
      <h4>Employees</h4>

      <div style={{ marginBottom: "12px" }}>
        <div className="form-row">
          <input
            type="text"
            placeholder="Employee Name"
            className="small-input"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />

          <input
            type="text"
            placeholder="Department Name"
            className="small-input"
            value={form.department_name}
            onChange={(e) =>
              setForm({ ...form, department_name: e.target.value })
            }
          />

          <input
            type="email"
            placeholder="Email"
            className="small-input"
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />

          <button className="btn-primary" onClick={submit}>
            Add Employee
          </button>
        </div>
      </div>

      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Department</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {list.map((employee) => (
            <tr key={employee._id}>
              <td>{employee.name}</td>
              <td>{employee.department_id?.department_name || "Department not found"}</td>
              <td>{employee.email}</td>
              <td>
                <button
                  className="btn-danger"
                  onClick={() => remove(employee._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}