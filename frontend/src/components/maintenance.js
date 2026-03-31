// Maintenance.jsx

import React, { useEffect, useState } from "react";
import api from "../api/api";

export default function Maintenance() {
  const [list, setList] = useState([]);
  const [form, setForm] = useState({
    serial_no: "",
    vendor_name: "",
    issue_description: "",
    maintenance_date: "",
    status: "Under Maintenance",
  });

  const load = async () => {
    try {
      const res = await api.get("/maintenance");
      setList(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load maintenance records");
    }
  };

  useEffect(() => {
    load();
  }, []);

  const submit = async () => {
    try {
      await api.post("/maintenance", form);

      setForm({
        serial_no: "",
        vendor_name: "",
        issue_description: "",
        maintenance_date: "",
        status: "Under Maintenance",
      });

      load();
    } catch (err) {
      console.error(err);

      const message =
        err.response?.data?.message || "Error adding maintenance record";

      alert(message);
    }
  };

  const remove = async (id) => {
    if (!window.confirm("Delete maintenance record?")) return;

    try {
      await api.delete(`/maintenance/${id}`);
      load();
    } catch (err) {
      console.error(err);
      alert("Error deleting record");
    }
  };

  return (
    <div className="card">
      <h4>Maintenance Records</h4>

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
            placeholder="Vendor Name"
            className="small-input"
            value={form.vendor_name}
            onChange={(e) =>
              setForm({ ...form, vendor_name: e.target.value })
            }
          />

          <input
            placeholder="Issue Description"
            className="small-input"
            value={form.issue_description}
            onChange={(e) =>
              setForm({ ...form, issue_description: e.target.value })
            }
          />

          <input
            type="date"
            className="small-input"
            value={form.maintenance_date}
            onChange={(e) =>
              setForm({ ...form, maintenance_date: e.target.value })
            }
          />

          <select
            className="small-input"
            value={form.status}
            onChange={(e) =>
              setForm({ ...form, status: e.target.value })
            }
          >
            <option value="Under Maintenance">Under Maintenance</option>
            <option value="Available">Available</option>
            <option value="Assigned">Assigned</option>
          </select>

          <button className="btn-primary" onClick={submit}>
            Add
          </button>
        </div>
      </div>

      <table className="table">
        <thead>
          <tr>
            <th>Laptop Serial No</th>
            <th>Vendor</th>
            <th>Issue Description</th>
            <th>Date</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {list.map((m) => (
            <tr key={m._id}>
              <td>{m.laptop_id?.serial_no || "Laptop not found"}</td>
              <td>{m.vendor_id?.name || "Vendor not found"}</td>
              <td>{m.issue_description}</td>
              <td>
                {m.maintenance_date
                  ? new Date(m.maintenance_date).toLocaleDateString()
                  : "—"}
              </td>
              <td>{m.status}</td>
              <td>
                <button
                  className="btn-danger"
                  onClick={() => remove(m._id)}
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