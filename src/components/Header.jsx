import React from "react";

const Header = ({ cartCount }) => {
  return (
    <header style={{ padding: "10px", background: "#4CAF50", color: "white" }}>
      <h1>Farmer Grocery Store</h1>
      <p>Cart Items: {cartCount}</p>
    </header>
  );
};

export default Header;
