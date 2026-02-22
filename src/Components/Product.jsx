import React from "react";
import { useUser } from "../Context/Context";

function Product() {
  const { inventory } = useUser();

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-full mx-auto bg-white shadow-xl rounded-2xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          My Inventory
        </h1>

        <div className="overflow-x-auto w-full">
          <table className="min-w-[1800px] w-full border border-gray-200 rounded-lg">
            <thead className="bg-gray-200">
              <tr className="whitespace-nowrap">
                <th className="p-4 text-left">Serial No</th>
                <th className="p-4 text-left">Product Type</th>
                <th className="p-4 text-left">Serial Number</th>
                <th className="p-4 text-left">Purchase Date</th>
                <th className="p-4 text-left">Issued Date</th>
                <th className="p-4 text-left">Quantity</th>
                <th className="p-4 text-left">Stock Register Page No</th>
                <th className="p-4 text-left">EPR Object</th>
                <th className="p-4 text-left">Status</th>
                <th className="p-4 text-left">Issued To</th>
                <th className="p-4 text-left">EMP No</th>
                <th className="p-4 text-left">Reference File No</th>
                <th className="p-4 text-left">Inventory Location</th>
                <th className="p-4 text-left">Remarks</th>
              </tr>
            </thead>

            <tbody>
              {inventory.length > 0 ? (
                inventory.map((item) => (
                  <tr
                    key={item.id}
                    className="border-t hover:bg-gray-50 whitespace-nowrap"
                  >
                    <td className="p-4">{item.serialNo}</td>
                    <td className="p-4">{item.productType}</td>
                    <td className="p-4">{item.serialNumber}</td>
                    <td className="p-4">{item.purchaseDate}</td>
                    <td className="p-4">
                      {item.issuedDate || "-"}
                    </td>
                    <td className="p-4">{item.qty}</td>
                    <td className="p-4">{item.stockRegisterPageNo}</td>
                    <td className="p-4">{item.eprObject}</td>

                    {/* Status Color Logic */}
                    <td
                      className={`p-4 font-semibold ${
                        item.status === "Available"
                          ? "text-green-600"
                          : item.status === "Issued"
                          ? "text-blue-600"
                          : item.status === "Under Repair"
                          ? "text-yellow-600"
                          : "text-red-600"
                      }`}
                    >
                      {item.status}
                    </td>

                    <td className="p-4">{item.currentlyIssuedTo}</td>
                    <td className="p-4">{item.empNo}</td>
                    <td className="p-4">{item.referenceFileNo}</td>
                    <td className="p-4">{item.inventoryLocation}</td>
                    <td className="p-4">{item.remarks}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="14"
                    className="text-center p-8 text-gray-500"
                  >
                    No Inventory Found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Product;