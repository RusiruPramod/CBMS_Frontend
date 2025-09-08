import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaPlus,
  FaSignOutAlt,
  FaCheckCircle,
  FaTimesCircle,
} from "react-icons/fa";
import { addInventory, getInventory } from "../services/api/inventoryService";
// import { getItems, addItem } from "../services/api/inventoryService";

const Dashboard = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const initialState = {
    date: new Date().toISOString().split("T")[0],
    inventoryNumber: "",
    itemName: "",
    technicalOfficer: "",
    description: "",
    inStock: false,
    complete: false,
  };

  const [formData, setFormData] = useState(initialState);
  const [items, setItems] = useState([]);

  // Fetch items from backend
  useEffect(() => {
    if (token) {
      getInventory(token)
        .then((data) => setItems(data))
        .catch((err) => console.error(err));
    }
  }, [token]);

  // Handle form input
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  // Handle submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addInventory(formData, token);
      const updated = await getInventory(token);
      setItems(updated);
      setFormData(initialState);
    } catch (err) {
      console.error(err);
    }
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div
      className="min-h-screen p-6"
      style={{ backgroundColor: "var(--color-bg)", color: "var(--color-text)" }}
    >
      {/* Header */}
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold tracking-wide">Inventory Dashboard</h1>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-500 hover:bg-red-600 text-white font-semibold shadow-md transition"
        >
          <FaSignOutAlt /> Logout
        </button>
      </header>

      <div className="flex flex-col md:flex-row gap-6">
        {/* Form */}
        <div className="w-full md:w-1/3 p-6 rounded-xl shadow-md border bg-white">
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            <FaPlus /> Add New Item
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            {["date", "inventoryNumber", "itemName", "technicalOfficer"].map(
              (field, i) => (
                <div key={i}>
                  <label className="block text-sm font-medium capitalize mb-1">
                    {field.replace(/([A-Z])/g, " $1")}:
                  </label>
                  <input
                    type={field === "date" ? "date" : "text"}
                    name={field}
                    value={formData[field]}
                    onChange={handleChange}
                    className="w-full p-3 rounded-xl border focus:outline-none transition"
                    style={{
                      borderColor: "#d1d5db",
                      color: "var(--color-text)",
                    }}
                    placeholder={
                      field === "inventoryNumber" ? "e.g., INV-0001" : ""
                    }
                    required={field !== "inventoryNumber"}
                  />
                </div>
              )
            )}

            <div>
              <label className="block text-sm font-medium mb-1">
                Description:
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="w-full p-3 rounded-xl border focus:outline-none transition"
                style={{
                  borderColor: "#d1d5db",
                  color: "var(--color-text)",
                }}
                required
              />
            </div>

            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  name="inStock"
                  checked={formData.inStock}
                  onChange={handleChange}
                  className="rounded border-gray-400"
                />{" "}
                In Stock
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  name="complete"
                  checked={formData.complete}
                  onChange={handleChange}
                  className="rounded border-gray-400"
                />{" "}
                Complete
              </label>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-xl hover:bg-blue-700 transition"
            >
              Add Item
            </button>
          </form>
        </div>

        {/* Items Table */}
        <div className="w-full md:w-2/3 p-6 rounded-xl shadow-md border bg-white overflow-x-auto">
          <h2 className="text-2xl font-semibold mb-4">Recent Items</h2>
          {items.length === 0 ? (
            <div className="text-center py-10 text-gray-500">
              <p>No items added yet</p>
              <p>Add your first item using the form.</p>
            </div>
          ) : (
            <table className="min-w-full border-collapse">
              <thead>
                <tr className="bg-gray-200">
                  {[
                    "Inventory #",
                    "Item Name",
                    "Technical Officer",
                    "Date",
                    "In Stock",
                    "Complete",
                    "Description",
                  ].map((col, i) => (
                    <th key={i} className="border px-4 py-2 text-left">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {items.map((item, idx) => (
                  <tr key={idx} className="hover:bg-gray-100 transition">
                    <td className="border px-4 py-2">{item.inventoryNumber}</td>
                    <td className="border px-4 py-2">{item.itemName}</td>
                    <td className="border px-4 py-2">{item.technicalOfficer}</td>
                    <td className="border px-4 py-2">{item.date}</td>
                    <td className="border px-4 py-2 text-center">
                      {item.inStock ? (
                        <FaCheckCircle className="text-green-500 mx-auto" />
                      ) : (
                        <FaTimesCircle className="text-red-500 mx-auto" />
                      )}
                    </td>
                    <td className="border px-4 py-2 text-center">
                      {item.complete ? (
                        <FaCheckCircle className="text-green-500 mx-auto" />
                      ) : (
                        <FaTimesCircle className="text-red-500 mx-auto" />
                      )}
                    </td>
                    <td className="border px-4 py-2">{item.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
