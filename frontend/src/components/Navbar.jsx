import React from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/api";

const Navbar = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const logout = async () => {
    await api.post("/auth/logout");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0.75rem 2rem",
        borderBottom: "1px solid var(--border)",
        background: "var(--surface-1)",
      }}
    >
      <Link
        to="/dashboard"
        style={{ fontWeight: 500, textDecoration: "none", fontSize: "16px" }}
      >
        📚 LibraryMS
      </Link>
      <div
        style={{
          display: "flex",
          gap: "1.5rem",
          alignItems: "center",
          fontSize: "14px",
        }}
      >
        <Link to="/books">Books</Link>
        <Link to="/my-borrows">My Borrows</Link>
        <Link to="/notifications">Notifications</Link>
        {(user.role === "admin" || user.role === "librarian") && (
          <Link to="/admin">Admin</Link>
        )}
        <Link to="/profile">Profile</Link>
        <button
          onClick={logout}
          style={{
            background: "none",
            border: "1px solid var(--border)",
            borderRadius: "8px",
            padding: "0.35rem 0.9rem",
            cursor: "pointer",
            fontSize: "13px",
          }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
