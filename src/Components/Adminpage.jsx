import React, { useState } from "react";
import { Link } from "react-router-dom";

function Adminpage() {
  const [activeSection, setActiveSection] = useState("add");
  return (
    <div className="min-h-screen bg-gray-100 flex">

      {/* ================= SIDEBAR ================= */}
      <div className="w-64 bg-white shadow-lg p-6">
        <h2 className="text-2xl font-bold mb-8 text-blue-600">
          Admin Panel
        </h2>

        <ul className="space-y-4">
          <li>
            <Link to="/Add">
              <button
                onClick={() => setActiveSection("add")}
                className={`w-full text-left px-4 py-3 rounded-lg transition 
                ${activeSection === "add"
                    ? "bg-blue-600 text-white"
                    : "hover:bg-gray-200"
                  }`}
              >
                ➕ Add Product
              </button>
            </Link>
          </li>

          <li>
            <Link to="/Product">
              <button
                onClick={() => setActiveSection("list")}
                className={`w-full text-left px-4 py-3 rounded-lg transition 
                ${activeSection === "list"
                    ? "bg-blue-600 text-white"
                    : "hover:bg-gray-200"
                  }`}
              >
                📋 Product List
              </button>
            </Link>
          </li>
        </ul>
      </div>



    </div>
  );
}

export default Adminpage;