import React, { useEffect, useState } from "react";
import api from "../api/api";

export default function Laptops() {
  const [list, setList] = useState([]);
  const [form, setForm] = useState({
    model: "",
    brand: "",
    serial_no: "",
    employee_name: "",
    vendor_name: "",
    status: "Available",
  });

  const load = async () => {
    try {
      const res = await api.get("/laptops");
      setList(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load laptops");
    }
  };

  useEffect(() => {
    load();
  }, []);

  const submit = async () => {
    try {
      await api.post("/laptops", form);

      setForm({
        model: "",
        brand: "",
        serial_no: "",
        employee_name: "",
        vendor_name: "",
        status: "Available",
      });

      load();
    } catch (err) {
      console.error(err);

      const message =
        err.response?.data?.message || "Failed to add laptop";

      alert(message);
    }
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this laptop?")) return;

    try {
      await api.delete(`/laptops/${id}`);
      load();
    } catch (err) {
      console.error(err);
      alert("Failed to delete laptop");
    }
  };

  return (
    <div className="card">
      <h4>Laptops</h4>

      <div style={{ marginBottom: 12 }}>
        <div className="form-row">
          <input
            placeholder="Model"
            className="small-input"
            value={form.model}
            onChange={(e) => setForm({ ...form, model: e.target.value })}
          />

          <input
            placeholder="Brand"
            className="small-input"
            value={form.brand}
            onChange={(e) => setForm({ ...form, brand: e.target.value })}
          />

          <input
            placeholder="Serial No"
            className="small-input"
            value={form.serial_no}
            onChange={(e) => setForm({ ...form, serial_no: e.target.value })}
          />
        </div>

        <div className="form-row">
          <input
            placeholder="Employee Name"
            className="small-input"
            value={form.employee_name}
            onChange={(e) =>
              setForm({ ...form, employee_name: e.target.value })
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

          <select
            className="small-input"
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
          >
            <option>Available</option>
            <option>Assigned</option>
            <option>Under Maintenance</option>
          </select>

          <button className="btn-primary" onClick={submit}>
            Add
          </button>
        </div>
      </div>

      <table className="table">
        <thead>
          <tr>
            <th>Model</th>
            <th>Brand</th>
            <th>Serial</th>
            <th>Employee</th>
            <th>Vendor</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {list.map((laptop) => (
            <tr key={laptop._id}>
              <td>{laptop.model}</td>
              <td>{laptop.brand}</td>
              <td>{laptop.serial_no}</td>
              <td>{laptop.employee_id?.name || "—"}</td>
              <td>{laptop.vendor_id?.name || "—"}</td>
              <td>{laptop.status}</td>
              <td>
                <button
                  className="btn-danger"
                  onClick={() => remove(laptop._id)}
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