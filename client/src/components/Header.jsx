// src/components/Header.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();

  const handleLogoClick = () => {
    navigate("/profile"); // profile page par redirect karega
  };

  const handleLogout = () => {
    localStorage.removeItem("token"); // token delete
    navigate("/login"); // login page par bhej de
  };

  return (
    <div className="navbar bg-dark text-white p-2 d-flex justify-content-between align-items-center">
      {/* Logo "H" */}
      <h2
        onClick={handleLogoClick}
        style={{ cursor: "pointer", margin: 0, userSelect: "none" }}
      >
        H
      </h2>

      {/* Logout Button */}
      <button className="btn btn-danger btn-sm" onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
};

export default Header;
