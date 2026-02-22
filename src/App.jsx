import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Fortcil from "./Components/Fortcil";
import Loginpage from "./Components/Loginpage";
import Adminpage from "./Components/Adminpage";
import Add from "./Components/Add";
import Product from "./Components/Product";

function App() {
  return (
    <Router>
      <Routes>

        <Route path="/" element={<Loginpage />} />


        <Route path="/dashboard" element={<Fortcil />} />


        <Route path="/admin" element={<Adminpage />} />
        <Route path="/Add" element={<Add />} />
        <Route path="/Product" element={<Product />} />

      </Routes>
    </Router>
  );
}

export default App;