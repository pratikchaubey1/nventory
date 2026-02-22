import React, { createContext, useContext, useEffect, useState } from "react";

const UserContext = createContext(null);

export const useUser = () => useContext(UserContext);

export const UserProvider = ({ children }) => {
  const [inventory, setInventory] = useState([
    {
      id: 1,
      serialNo: 101,
      laptopModel: "Dell Inspiron 15",
      serialNumber: "DL12345XYZ",
      dateOfPurchase: "2026-01-10",
      quantity: 1,
      stockRegisterPageNo: "45A",
      eprObject: "IT-Asset",
      laptopStatus: "Available",
      currentlyIssuedTo: "-",
      empNo: "-",
      dateOfIssue: "-",
      referenceFileNo: "REF-001",
      inventoryLocation: "Main Office",
      remarks: "New Laptop"
    }
  ]);

  return (
    <UserContext.Provider value={{ inventory, setInventory }}>
      {children}
    </UserContext.Provider>
  );
};

export default UserContext;
