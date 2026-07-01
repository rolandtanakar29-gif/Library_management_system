import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/api";

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const res = await api.post("/auth/login", form);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      navigate("/dashboard");
    } catch (error) {
      alert(error.response?.data?.message || "Login failed.");
    } finally {
      setLoading(false);
    }
  };

  // ── Styles ──
  const styles = {
    page: {
      minHeight: "100vh",
      background: "linear-gradient(135deg, #f5f7fa 0%, #e8ecf1 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "1rem",
      fontFamily: "'Inter', 'Segoe UI', sans-serif",
    },
    card: {
      background: "#ffffff",
      borderRadius: "20px",
      boxShadow: "0 8px 40px rgba(0,0,0,0.10)",
      padding: "2.5rem 2.25rem",
      width: "100%",
      maxWidth: "420px",
    },
    logoRow: {
      display: "flex",
      alignItems: "center",
      gap: "0.6rem",
      marginBottom: "1.75rem",
    },
    logoIcon: {
      fontSize: "2rem",
      lineHeight: 1,
    },
    logoText: {
      fontSize: "15px",
      fontWeight: 600,
      color: "#1a1a2e",
      letterSpacing: "-0.01em",
    },
    logoSub: {
      fontSize: "11px",
      color: "#888",
      fontWeight: 400,
    },
    heading: {
      fontSize: "1.6rem",
      fontWeight: 700,
      color: "#1a1a2e",
      margin: "0 0 0.25rem",
      letterSpacing: "-0.02em",
    },
    subheading: {
      fontSize: "13.5px",
      color: "#888",
      margin: "0 0 2rem",
    },
    divider: {
      height: "1px",
      background: "#f0f0f0",
      margin: "0 0 1.75rem",
    },
    formGroup: {
      marginBottom: "1.25rem",
    },
    label: {
      display: "block",
      fontSize: "13px",
      fontWeight: 500,
      color: "#444",
      marginBottom: "0.4rem",
    },
    input: {
      width: "100%",
      padding: "0.7rem 1rem",
      borderRadius: "10px",
      border: "1.5px solid #e8e8e8",
      fontSize: "14px",
      color: "#1a1a2e",
      background: "#fafafa",
      outline: "none",
      transition: "border 0.2s",
      boxSizing: "border-box",
    },
    passwordWrapper: {
      position: "relative",
    },
    passwordToggle: {
      position: "absolute",
      right: "0.9rem",
      top: "50%",
      transform: "translateY(-50%)",
      background: "none",
      border: "none",
      cursor: "pointer",
      fontSize: "13px",
      color: "#888",
      padding: 0,
    },
    forgotRow: {
      display: "flex",
      justifyContent: "flex-end",
      marginTop: "-0.75rem",
      marginBottom: "1.5rem",
    },
    forgotLink: {
      fontSize: "12px",
      color: "#534AB7",
      textDecoration: "none",
    },
    submitBtn: {
      width: "100%",
      padding: "0.8rem",
      borderRadius: "10px",
      border: "none",
      background: loading
        ? "#a39dd4"
        : "linear-gradient(135deg, #534AB7 0%, #7B6FD4 100%)",
      color: "#fff",
      fontWeight: 600,
      fontSize: "14.5px",
      cursor: loading ? "not-allowed" : "pointer",
      letterSpacing: "0.01em",
      transition: "opacity 0.2s",
      marginBottom: "1.5rem",
    },
    footer: {
      textAlign: "center",
      fontSize: "13px",
      color: "#888",
    },
    footerLink: {
      color: "#534AB7",
      fontWeight: 500,
      textDecoration: "none",
    },
    orRow: {
      display: "flex",
      alignItems: "center",
      gap: "0.75rem",
      margin: "1.25rem 0",
    },
    orLine: {
      flex: 1,
      height: "1px",
      background: "#f0f0f0",
    },
    orText: {
      fontSize: "12px",
      color: "#bbb",
      whiteSpace: "nowrap",
    },
    memberBadge: {
      display: "flex",
      alignItems: "center",
      gap: "0.5rem",
      background: "#f5f3ff",
      border: "1px solid #e0dbff",
      borderRadius: "10px",
      padding: "0.6rem 1rem",
      marginBottom: "1.75rem",
    },
    memberBadgeIcon: { fontSize: "1rem" },
    memberBadgeText: { fontSize: "12px", color: "#534AB7", fontWeight: 500 },
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        {/* ── Logo ── */}
        <div style={styles.logoRow}>
          <span style={styles.logoIcon}>📚</span>
          <div>
            <div style={styles.logoText}>LibraryMS</div>
            <div style={styles.logoSub}>Library Management System</div>
          </div>
        </div>

        <div style={styles.divider} />

        {/* ── Member badge ── */}
        <div style={styles.memberBadge}>
          <span style={styles.memberBadgeIcon}>🔐</span>
          <span style={styles.memberBadgeText}>
            Sign in to access your library account
          </span>
        </div>

        {/* ── Heading ── */}
        <h2 style={styles.heading}>Welcome back</h2>
        <p style={styles.subheading}>Enter your credentials to continue</p>

        {/* ── Form ── */}
        <form onSubmit={handleSubmit}>
          {/* Email */}
          <div style={styles.formGroup}>
            <label style={styles.label}>Email Address</label>
            <input
              style={styles.input}
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
              onFocus={(e) => (e.target.style.border = "1.5px solid #534AB7")}
              onBlur={(e) => (e.target.style.border = "1.5px solid #e8e8e8")}
            />
          </div>

          {/* Password */}
          <div style={styles.formGroup}>
            <label style={styles.label}>Password</label>
            <div style={styles.passwordWrapper}>
              <input
                style={{ ...styles.input, paddingRight: "3rem" }}
                type={showPassword ? "text" : "password"}
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
                onFocus={(e) => (e.target.style.border = "1.5px solid #534AB7")}
                onBlur={(e) => (e.target.style.border = "1.5px solid #e8e8e8")}
              />
              <button
                type="button"
                style={styles.passwordToggle}
                onClick={() => setShowPassword((p) => !p)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {/* Forgot password row */}
          <div style={styles.forgotRow}>
            <span style={styles.forgotLink}>Forgot password?</span>
          </div>

          {/* Submit */}
          <button type="submit" style={styles.submitBtn} disabled={loading}>
            {loading ? "Signing in..." : "Sign In →"}
          </button>
        </form>

        {/* ── Footer ── */}
        <div style={styles.orRow}>
          <div style={styles.orLine} />
          <span style={styles.orText}>New to LibraryMS?</span>
          <div style={styles.orLine} />
        </div>

        <p style={styles.footer}>
          Don't have an account?{" "}
          <Link to="/register" style={styles.footerLink}>
            Create one free
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
