import React, { useEffect, useState } from "react";
import api from "../api/api";

export default function Vendors() {
  const [list, setList] = useState([]);
  const [form, setForm] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
  });

  const load = async () => {
    try {
      const res = await api.get("/vendors");
      setList(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load vendors");
    }
  };

  useEffect(() => {
    load();
  }, []);

  const submit = async () => {
    try {
      await api.post("/vendors", form);

      setForm({
        name: "",
        company: "",
        phone: "",
        email: "",
      });

      load();
    } catch (err) {
      console.error(err);
      alert("Error adding vendor");
    }
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this vendor?")) return;

    try {
      await api.delete(`/vendors/${id}`);
      load();
    } catch (err) {
      console.error(err);
      alert("Error deleting vendor");
    }
  };

  return (
    <div className="card">
      <h4>Vendors</h4>

      <div style={{ marginBottom: "12px" }}>
        <div className="form-row">
          <input
            type="text"
            placeholder="Vendor Name"
            className="small-input"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <input
            type="text"
            placeholder="Company"
            className="small-input"
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
          />

          <input
            type="text"
            placeholder="Phone"
            className="small-input"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />

          <input
            type="email"
            placeholder="Email"
            className="small-input"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <button className="btn-primary" onClick={submit}>
            Add
          </button>
        </div>
      </div>

      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Company</th>
            <th>Phone</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {list.map((vendor) => (
            <tr key={vendor._id}>
              <td>{vendor.name}</td>
              <td>{vendor.company}</td>
              <td>{vendor.phone}</td>
              <td>{vendor.email}</td>
              <td>
                <button
                  className="btn-danger"
                  onClick={() => remove(vendor._id)}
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