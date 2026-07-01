import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/api";

const Register = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);
      const res = await api.post("/auth/register", {
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
        confirmPassword: formData.confirmPassword,
      });

      alert(res.data.message || "Registration Successful!");
      setFormData({ fullName: "", email: "", phone: "", password: "", confirmPassword: "" });
      navigate("/login");
    } catch (error) {
      alert(error.response?.data?.message || "Registration failed.");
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
      padding: "2rem 1rem",
      fontFamily: "'Inter', 'Segoe UI', sans-serif",
    },
    card: {
      background: "#ffffff",
      borderRadius: "20px",
      boxShadow: "0 8px 40px rgba(0,0,0,0.10)",
      padding: "2.5rem 2.25rem",
      width: "100%",
      maxWidth: "460px",
    },
    logoRow: {
      display: "flex",
      alignItems: "center",
      gap: "0.6rem",
      marginBottom: "1.75rem",
    },
    logoIcon: { fontSize: "2rem", lineHeight: 1 },
    logoText: {
      fontSize: "15px",
      fontWeight: 600,
      color: "#1a1a2e",
      letterSpacing: "-0.01em",
    },
    logoSub: { fontSize: "11px", color: "#888", fontWeight: 400 },
    divider: { height: "1px", background: "#f0f0f0", margin: "0 0 1.75rem" },
    badge: {
      display: "flex",
      alignItems: "center",
      gap: "0.5rem",
      background: "#f5f3ff",
      border: "1px solid #e0dbff",
      borderRadius: "10px",
      padding: "0.6rem 1rem",
      marginBottom: "1.75rem",
    },
    badgeText: { fontSize: "12px", color: "#534AB7", fontWeight: 500 },
    heading: {
      fontSize: "1.6rem",
      fontWeight: 700,
      color: "#1a1a2e",
      margin: "0 0 0.25rem",
      letterSpacing: "-0.02em",
    },
    subheading: {
      fontSize: "13px",
      color: "#888",
      margin: "0 0 1.75rem",
      lineHeight: 1.6,
    },
    row: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "1rem",
    },
    formGroup: { marginBottom: "1.15rem" },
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
      boxSizing: "border-box",
      transition: "border 0.2s",
    },
    passwordWrapper: { position: "relative" },
    toggle: {
      position: "absolute",
      right: "0.9rem",
      top: "50%",
      transform: "translateY(-50%)",
      background: "none",
      border: "none",
      cursor: "pointer",
      fontSize: "12px",
      color: "#888",
      padding: 0,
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
      marginTop: "0.5rem",
      marginBottom: "1.5rem",
    },
    orRow: {
      display: "flex",
      alignItems: "center",
      gap: "0.75rem",
      margin: "0 0 1.25rem",
    },
    orLine: { flex: 1, height: "1px", background: "#f0f0f0" },
    orText: { fontSize: "12px", color: "#bbb", whiteSpace: "nowrap" },
    footer: { textAlign: "center", fontSize: "13px", color: "#888" },
    footerLink: { color: "#534AB7", fontWeight: 500, textDecoration: "none" },
  };

  const focusOn = (e) => (e.target.style.border = "1.5px solid #534AB7");
  const focusOff = (e) => (e.target.style.border = "1.5px solid #e8e8e8");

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

        {/* ── Badge ── */}
        <div style={styles.badge}>
          <span>🎓</span>
          <span style={styles.badgeText}>Create a free member account</span>
        </div>

        {/* ── Heading ── */}
        <h2 style={styles.heading}>Member Registration</h2>
        <p style={styles.subheading}>
          Create your account to access library resources, reservations,
          borrowing history, and other member services.
        </p>

        {/* ── Form ── */}
        <form onSubmit={handleSubmit}>

          {/* Full Name + Phone in a row */}
          <div style={styles.row}>
            <div style={styles.formGroup}>
              <label style={styles.label} htmlFor="fullName">Full Name</label>
              <input
                style={styles.input}
                id="fullName"
                type="text"
                name="fullName"
                placeholder="John Doe"
                value={formData.fullName}
                onChange={handleChange}
                onFocus={focusOn}
                onBlur={focusOff}
                required
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label} htmlFor="phone">Phone Number</label>
              <input
                style={styles.input}
                id="phone"
                type="tel"
                name="phone"
                placeholder="+91 9876543210"
                value={formData.phone}
                onChange={handleChange}
                onFocus={focusOn}
                onBlur={focusOff}
                required
              />
            </div>
          </div>

          {/* Email */}
          <div style={styles.formGroup}>
            <label style={styles.label} htmlFor="email">Email Address</label>
            <input
              style={styles.input}
              id="email"
              type="email"
              name="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              onFocus={focusOn}
              onBlur={focusOff}
              required
            />
          </div>

          {/* Password + Confirm in a row */}
          <div style={styles.row}>
            <div style={styles.formGroup}>
              <label style={styles.label} htmlFor="password">Password</label>
              <div style={styles.passwordWrapper}>
                <input
                  style={{ ...styles.input, paddingRight: "3rem" }}
                  id="password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Min 6 characters"
                  value={formData.password}
                  onChange={handleChange}
                  onFocus={focusOn}
                  onBlur={focusOff}
                  required
                />
                <button type="button" style={styles.toggle} onClick={() => setShowPassword((p) => !p)}>
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label} htmlFor="confirmPassword">Confirm Password</label>
              <div style={styles.passwordWrapper}>
                <input
                  style={{ ...styles.input, paddingRight: "3rem" }}
                  id="confirmPassword"
                  type={showConfirm ? "text" : "password"}
                  name="confirmPassword"
                  placeholder="Repeat password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  onFocus={focusOn}
                  onBlur={focusOff}
                  required
                />
                <button type="button" style={styles.toggle} onClick={() => setShowConfirm((p) => !p)}>
                  {showConfirm ? "Hide" : "Show"}
                </button>
              </div>
            </div>
          </div>

          {/* Submit */}
          <button type="submit" style={styles.submitBtn} disabled={loading}>
            {loading ? "Creating Account..." : "Create Account →"}
          </button>
        </form>

        {/* ── Footer ── */}
        <div style={styles.orRow}>
          <div style={styles.orLine} />
          <span style={styles.orText}>Already a member?</span>
          <div style={styles.orLine} />
        </div>

        <p style={styles.footer}>
          Already have an account?{" "}
          <Link to="/login" style={styles.footerLink}>Sign In</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;