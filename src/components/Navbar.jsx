import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav style={{ padding: "20px", background: "darkcyan" }}>
      <Link to="/" style={{ marginRight: "15px",color:"white",textDecoration:"none"}}>HOME</Link>
      <Link to="/add" style={{ color:"white",textDecoration:"none"}}>ADDPRODUCTS</Link>
    </nav>
  );
};

export default Navbar
