{/* ================= SHOW INVENTORY SECTION ================= */}
      <div className="bg-white shadow-xl rounded-2xl p-8">
        <h1 className="text-2xl font-bold mb-6 text-green-600">
          Inventory Records
        </h1>

        <div className="overflow-x-auto w-full">
          <table className="min-w-[2000px] w-full border border-gray-200 rounded-lg">
            <thead className="bg-gray-200">
              <tr className="whitespace-nowrap">
                <th className="p-4 text-left">S. No</th>
                <th className="p-4 text-left">Laptop Model</th>
                <th className="p-4 text-left">S/N</th>
                <th className="p-4 text-left">DOP</th>
                <th className="p-4 text-left">QTY</th>
                <th className="p-4 text-left">Status</th>
                <th className="p-4 text-left">Location</th>
                <th className="p-4 text-left">Issued To</th>
                <th className="p-4 text-left">Remarks</th>
              </tr>
            </thead>

            <tbody>
              {inventory.map((item) => (
                <tr key={item.id} className="border-t hover:bg-gray-50 whitespace-nowrap">
                  <td className="p-4">{item.serialNo}</td>
                  <td className="p-4">{item.laptopModel}</td>
                  <td className="p-4">{item.serialNumber}</td>
                  <td className="p-4">{item.dop}</td>
                  <td className="p-4">{item.qty}</td>
                  <td className="p-4 font-semibold text-green-600">{item.laptopStatus}</td>
                  <td className="p-4">{item.inventoryLocation}</td>
                  <td className="p-4">{item.currentlyIssuedTo}</td>
                  <td className="p-4">{item.remarks}</td>
                </tr>
              ))}

              {inventory.length === 0 && (
                <tr>
                  <td colSpan="9" className="text-center p-8 text-gray-500">
                    No inventory added yet
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
