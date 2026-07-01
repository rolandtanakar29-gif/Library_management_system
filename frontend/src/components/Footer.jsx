import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        background: "#fff",
        borderTop: "1px solid #f0f0f0",
        padding: "2.5rem 2rem 1.5rem",
        fontFamily: "'Inter', 'Segoe UI', sans-serif",
        marginTop: "auto",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "2fr 1fr 1fr 1fr",
          gap: "2rem",
          marginBottom: "2rem",
        }}
      >
        {/* ── Brand ── */}
        <div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              marginBottom: "0.75rem",
            }}
          >
            <span style={{ fontSize: "1.5rem" }}>📚</span>
            <span
              style={{ fontWeight: 700, fontSize: "16px", color: "#1a1a2e" }}
            >
              LibraryMS
            </span>
          </div>
          <p
            style={{
              fontSize: "13px",
              color: "#888",
              lineHeight: 1.7,
              margin: "0 0 1rem",
              maxWidth: "240px",
            }}
          >
            A modern library management system for members, librarians, and
            administrators.
          </p>
          <div style={{ display: "flex", gap: "0.5rem" }}>
            {["📖", "🎓", "🏛️"].map((icon, i) => (
              <div
                key={i}
                style={{
                  width: "32px",
                  height: "32px",
                  borderRadius: "8px",
                  background: "#f5f3ff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1rem",
                  cursor: "default",
                }}
              >
                {icon}
              </div>
            ))}
          </div>
        </div>

        {/* ── Navigation ── */}
        <div>
          <h4
            style={{
              fontSize: "12px",
              fontWeight: 600,
              color: "#aaa",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              margin: "0 0 1rem",
            }}
          >
            Navigation
          </h4>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}
          >
            {[
              { label: "Dashboard", to: "/dashboard" },
              { label: "Books", to: "/books" },
              { label: "My Borrows", to: "/my-borrows" },
              { label: "Profile", to: "/profile" },
            ].map((link) => (
              <Link
                key={link.to}
                to={link.to}
                style={{
                  fontSize: "13px",
                  color: "#555",
                  textDecoration: "none",
                }}
                onMouseEnter={(e) => (e.target.style.color = "#534AB7")}
                onMouseLeave={(e) => (e.target.style.color = "#555")}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* ── Account ── */}
        <div>
          <h4
            style={{
              fontSize: "12px",
              fontWeight: 600,
              color: "#aaa",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              margin: "0 0 1rem",
            }}
          >
            Account
          </h4>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}
          >
            {[
              { label: "Login", to: "/login" },
              { label: "Register", to: "/register" },
              { label: "Notifications", to: "/notifications" },
            ].map((link) => (
              <Link
                key={link.to}
                to={link.to}
                style={{
                  fontSize: "13px",
                  color: "#555",
                  textDecoration: "none",
                }}
                onMouseEnter={(e) => (e.target.style.color = "#534AB7")}
                onMouseLeave={(e) => (e.target.style.color = "#555")}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* ── Info ── */}
        <div>
          <h4
            style={{
              fontSize: "12px",
              fontWeight: 600,
              color: "#aaa",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              margin: "0 0 1rem",
            }}
          >
            Info
          </h4>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "0.5rem",
              }}
            >
              <span style={{ fontSize: "14px" }}>📍</span>
              <span
                style={{ fontSize: "12px", color: "#888", lineHeight: 1.5 }}
              >
                Library Building,
                <br />
                Main Campus
              </span>
            </div>
            <div
              style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
            >
              <span style={{ fontSize: "14px" }}>📞</span>
              <span style={{ fontSize: "12px", color: "#888" }}>
                +91 9676786754
              </span>
            </div>
            <div
              style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
            >
              <span style={{ fontSize: "14px" }}>✉️</span>
              <span style={{ fontSize: "12px", color: "#888" }}>
                library@rodeoinstitution.edu
              </span>
            </div>
            <div
              style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
            >
              <span style={{ fontSize: "14px" }}>🕐</span>
              <span style={{ fontSize: "12px", color: "#888" }}>
                Mon–Sat: 9am – 5pm
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Divider ── */}
      <div
        style={{
          height: "1px",
          background: "#f0f0f0",
          maxWidth: "1100px",
          margin: "0 auto 1.25rem",
        }}
      />

      {/* ── Bottom Row ── */}
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "0.5rem",
        }}
      >
        <p style={{ fontSize: "12px", color: "#bbb", margin: 0 }}>
          © {year} LibraryMS. All rights reserved.
        </p>
        <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
          <span style={{ fontSize: "12px", color: "#bbb" }}>Thanks for</span>
          <span style={{ fontSize: "12px", color: "#534AB7", fontWeight: 500 }}>
            using 
          </span>
          <span style={{ fontSize: "12px", color: "#bbb" }}></span>
          <span style={{ fontSize: "12px", color: "#1D9E75", fontWeight: 500 }}>
            Our
          </span>
          <span style={{ fontSize: "12px", color: "#bbb" }}></span>
          <span style={{ fontSize: "12px", color: "#EF9F27", fontWeight: 500 }}>
            Library Management System
          </span>
        </div>
        <div style={{ display: "flex", gap: "1rem" }}>
          {["Privacy Policy", "Terms of Use"].map((t) => (
            <span
              key={t}
              style={{ fontSize: "12px", color: "#bbb", cursor: "pointer" }}
              onMouseEnter={(e) => (e.target.style.color = "#534AB7")}
              onMouseLeave={(e) => (e.target.style.color = "#bbb")}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
