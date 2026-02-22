import React, { useState } from "react";
import { useUser } from "../Context/Context";

function Add() {
  const { setInventory } = useUser();

  const [formData, setFormData] = useState({
    serialNo: "",
    productType: "",
    serialNumber: "",
    purchaseDate: "",
    issuedDate: "",
    qty: 1,
    stockRegisterPageNo: "",
    eprObject: "",
    status: "Available",
    currentlyIssuedTo: "",
    empNo: "",
    referenceFileNo: "",
    inventoryLocation: "",
    remarks: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newItem = {
      id: Date.now(),
      ...formData,
    };

    setInventory((prev) => [...prev, newItem]);

    // Reset form
    setFormData({
      serialNo: "",
      productType: "",
      serialNumber: "",
      purchaseDate: "",
      issuedDate: "",
      qty: 1,
      stockRegisterPageNo: "",
      eprObject: "",
      status: "Available",
      currentlyIssuedTo: "",
      empNo: "",
      referenceFileNo: "",
      inventoryLocation: "",
      remarks: "",
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <div className="bg-white shadow-xl rounded-2xl p-8">
        <h1 className="text-2xl font-bold mb-6 text-blue-600">
          Add Inventory
        </h1>

        <form onSubmit={handleSubmit} className="grid md:grid-cols-4 gap-4">

          {/* Serial No */}
          <input
            name="serialNo"
            placeholder="S. No"
            value={formData.serialNo}
            onChange={handleChange}
            className="border p-3 rounded"
            required
          />

          {/* Product Type Dropdown */}
          <select
            name="productType"
            value={formData.productType}
            onChange={handleChange}
            className="border p-3 rounded"
            required
          >
            <option value="">-- Select Product Type --</option>
            <option value="Laptop">Laptop</option>
            <option value="Desktop">Desktop</option>
            <option value="Printer">Printer</option>
            <option value="Pendrive">Pendrive</option>
          </select>

          {/* Serial Number */}
          <input
            name="serialNumber"
            placeholder="Serial Number"
            value={formData.serialNumber}
            onChange={handleChange}
            className="border p-3 rounded"
            required
          />

          {/* Purchase Date */}
          <input
            type="date"
            name="purchaseDate"
            value={formData.purchaseDate}
            onChange={handleChange}
            className="border p-3 rounded"
            required
          />

          {/* Issued Date */}
          <input
            type="date"
            name="issuedDate"
            value={formData.issuedDate}
            onChange={handleChange}
            disabled={formData.status === "Available"}
            className="border p-3 rounded"
          />

          {/* Quantity */}
          <input
            type="number"
            name="qty"
            placeholder="Quantity"
            value={formData.qty}
            onChange={handleChange}
            className="border p-3 rounded"
          />

          {/* Stock Register Page */}
          <input
            name="stockRegisterPageNo"
            placeholder="Stock Register Page No"
            value={formData.stockRegisterPageNo}
            onChange={handleChange}
            className="border p-3 rounded"
          />

          {/* EPR Object */}
          <input
            name="eprObject"
            placeholder="EPR Object"
            value={formData.eprObject}
            onChange={handleChange}
            className="border p-3 rounded"
          />

          {/* Status */}
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="border p-3 rounded"
          >
            <option value="Available">Available</option>
            <option value="Issued">Issued</option>
            <option value="Under Repair">Under Repair</option>
          </select>

          {/* Issued To */}
          <input
            name="currentlyIssuedTo"
            placeholder="Currently Issued To"
            value={formData.currentlyIssuedTo}
            onChange={handleChange}
            className="border p-3 rounded"
          />

          {/* Employee No */}
          <input
            name="empNo"
            placeholder="EMP No"
            value={formData.empNo}
            onChange={handleChange}
            className="border p-3 rounded"
          />

          {/* Reference File */}
          <input
            name="referenceFileNo"
            placeholder="Reference File No"
            value={formData.referenceFileNo}
            onChange={handleChange}
            className="border p-3 rounded"
          />

          {/* Location */}
          <input
            name="inventoryLocation"
            placeholder="Inventory Location"
            value={formData.inventoryLocation}
            onChange={handleChange}
            className="border p-3 rounded"
          />

          {/* Remarks */}
          <input
            name="remarks"
            placeholder="Remarks"
            value={formData.remarks}
            onChange={handleChange}
            className="border p-3 rounded col-span-2"
          />

          {/* Submit */}
          <button
            type="submit"
            className="col-span-4 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Add Inventory
          </button>

        </form>
      </div>
    </div>
  );
}

export default Add;