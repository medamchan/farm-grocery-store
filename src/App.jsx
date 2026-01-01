import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import Store from "./pages/Store";

function App() {
  const [cart, setCart] = useState([]);

  return (
    <Router>
      <Header cartCount={cart.length} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/store" element={<Store cart={cart} setCart={setCart} />} />
      </Routes>
    </Router>
  );
}

export default App;
