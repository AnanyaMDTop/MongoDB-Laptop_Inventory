// LaptopAssignments.jsx

import React, { useEffect, useState } from "react";
import api from "../api/api";

export default function LaptopAssignments() {
  const [list, setList] = useState([]);
  const [form, setForm] = useState({
    serial_no: "",
    employee_name: "",
    assigned_date: "",
    returned_date: "",
  });

  const load = async () => {
    try {
      const res = await api.get("/laptopassignments");
      setList(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load assignments");
    }
  };

  useEffect(() => {
    load();
  }, []);

  const submit = async () => {
    try {
      await api.post("/laptopassignments", form);

      setForm({
        serial_no: "",
        employee_name: "",
        assigned_date: "",
        returned_date: "",
      });

      load();
    } catch (err) {
      console.error(err);

      const message =
        err.response?.data?.message || "Error adding assignment";

      alert(message);
    }
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this assignment?")) return;

    try {
      await api.delete(`/laptopassignments/${id}`);
      load();
    } catch (err) {
      console.error(err);
      alert("Error deleting assignment");
    }
  };

  return (
    <div className="card">
      <h4>Laptop Assignments</h4>

      <div style={{ marginBottom: 12 }}>
        <div className="form-row">
          <input
            placeholder="Laptop Serial No"
            className="small-input"
            value={form.serial_no}
            onChange={(e) =>
              setForm({ ...form, serial_no: e.target.value })
            }
          />

          <input
            placeholder="Employee Name"
            className="small-input"
            value={form.employee_name}
            onChange={(e) =>
              setForm({ ...form, employee_name: e.target.value })
            }
          />

          <input
            type="date"
            className="small-input"
            value={form.assigned_date}
            onChange={(e) =>
              setForm({ ...form, assigned_date: e.target.value })
            }
          />

          <input
            type="date"
            className="small-input"
            value={form.returned_date}
            onChange={(e) =>
              setForm({ ...form, returned_date: e.target.value })
            }
          />

          <button className="btn-primary" onClick={submit}>
            Add
          </button>
        </div>
      </div>

      <table className="table">
        <thead>
          <tr>
            <th>Laptop Serial No</th>
            <th>Employee</th>
            <th>Assigned Date</th>
            <th>Returned Date</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {list.map((a) => (
            <tr key={a._id}>
              <td>{a.laptop_id?.serial_no || "Laptop not found"}</td>
              <td>{a.employee_id?.name || "Employee not found"}</td>
              <td>
                {a.assigned_date
                  ? new Date(a.assigned_date).toLocaleDateString()
                  : "—"}
              </td>
              <td>
                {a.returned_date
                  ? new Date(a.returned_date).toLocaleDateString()
                  : "—"}
              </td>
              <td>
                <button
                  className="btn-danger"
                  onClick={() => remove(a._id)}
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