import React, { useState, useRef, useEffect } from "react";
import api from "../api/api";

const Profile = () => {
  const cameraInputRef = useRef(null);
  const galleryInputRef = useRef(null);

  const [profile, setProfile] = useState({
    memberId: "",
    name: "",
    email: "",
    phone: "",
    address: "",
    membershipType: "Student",
    photo: null,
  });

  const [preview, setPreview] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
  try {
    const res = await api.get("/user/profile");

    const user = res.data.user;

    setProfile((prev) => ({
      ...prev,
      memberId: user.memberId || prev.memberId,
      name: user.fullName || "",
      email: user.email || "",
      phone: user.phone || "",
      address: user.address || "",
      membershipType: user.membershipType || "Student",
      photo: null,
    }));

    if (user.avatar) {
      setPreview(user.avatar);
    } else {
      setPreview(null);
    }

  } catch (error) {
    console.error("Error fetching profile:", error);
  }
};

  const handleChange = (e) =>
    setProfile((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image file.");
      return;
    }
    setProfile((prev) => ({ ...prev, photo: file }));
    setPreview(URL.createObjectURL(file));
  };

  useEffect(() => {
    return () => {
      if (preview && preview.startsWith("blob:")) URL.revokeObjectURL(preview);
    };
  }, [preview]);
const handleSave = async () => {
  try {
    setSaving(true);

    // 1. Update profile details
    await api.put("/user/profile", {
      fullName: profile.name,
      phone: profile.phone,
      address: profile.address,
      membershipType: profile.membershipType,
    });

    // 2. Upload profile photo (if a new one was selected)
    if (profile.photo) {
      const formData = new FormData();
      formData.append("photo", profile.photo);

      await api.put("/user/profile/photo", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
    }

    // 3. Fetch the updated profile from the backend
    await fetchProfile();

    // 4. Clear the selected photo after upload
    setProfile((prev) => ({
      ...prev,
      photo: null,
    }));

    alert("Profile saved successfully!");

  } catch (error) {
    console.error("Save profile error:", error);

    alert(
      error.response?.data?.message ||
      "Failed to save profile."
    );
  } finally {
    setSaving(false);
  }
};

  // ── Styles ──
  const styles = {
    page: {
      minHeight: "100vh",
      background: "#f5f7fa",
      padding: "2rem",
      fontFamily: "'Inter', 'Segoe UI', sans-serif",
    },
    header: {
      marginBottom: "2rem",
    },
    headerTitle: {
      fontSize: "1.5rem",
      fontWeight: 700,
      color: "#1a1a2e",
      margin: "0 0 0.25rem",
      letterSpacing: "-0.02em",
    },
    headerSub: {
      fontSize: "13px",
      color: "#888",
      margin: 0,
    },
    layout: {
      display: "grid",
      gridTemplateColumns: "280px 1fr",
      gap: "1.5rem",
      maxWidth: "900px",
    },
    card: {
      background: "#fff",
      borderRadius: "16px",
      padding: "1.75rem",
      boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
    },
    avatarSection: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      textAlign: "center",
    },
    avatarWrapper: {
      position: "relative",
      marginBottom: "1.25rem",
    },
    avatar: {
      width: "120px",
      height: "120px",
      borderRadius: "50%",
      objectFit: "cover",
      border: "4px solid #f0f0f0",
    },
    avatarPlaceholder: {
      width: "120px",
      height: "120px",
      borderRadius: "50%",
      background: "linear-gradient(135deg, #f5f3ff, #e0dbff)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "2.5rem",
      border: "4px solid #f0f0f0",
    },
    memberIdBadge: {
      background: "#f5f3ff",
      border: "1px solid #e0dbff",
      borderRadius: "20px",
      padding: "0.3rem 0.9rem",
      fontSize: "12px",
      fontWeight: 600,
      color: "#534AB7",
      letterSpacing: "0.03em",
      marginBottom: "1rem",
      display: "inline-block",
    },
    memberTypeBadge: {
      background: "#f0faf6",
      border: "1px solid #c3ead8",
      borderRadius: "20px",
      padding: "0.3rem 0.9rem",
      fontSize: "11px",
      fontWeight: 500,
      color: "#1D9E75",
      marginBottom: "1.5rem",
      display: "inline-block",
    },
    divider: {
      height: "1px",
      background: "#f5f5f5",
      margin: "1.25rem 0",
      width: "100%",
    },
    photoBtn: (primary) => ({
      width: "100%",
      padding: "0.6rem",
      borderRadius: "10px",
      border: primary ? "none" : "1.5px solid #e8e8e8",
      background: primary
        ? "linear-gradient(135deg, #534AB7, #7B6FD4)"
        : "#fff",
      color: primary ? "#fff" : "#444",
      fontSize: "13px",
      fontWeight: 500,
      cursor: "pointer",
      marginBottom: "0.5rem",
    }),
    infoRow: {
      display: "flex",
      alignItems: "center",
      gap: "0.5rem",
      fontSize: "13px",
      color: "#555",
      marginBottom: "0.6rem",
    },
    infoIcon: { fontSize: "1rem", width: "20px" },
    sectionTitle: {
      fontSize: "11px",
      fontWeight: 600,
      color: "#aaa",
      letterSpacing: "0.08em",
      textTransform: "uppercase",
      margin: "0 0 1.25rem",
    },
    formGrid: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "1rem",
    },
    formGroupFull: { marginBottom: "1.1rem" },
    formGroup: { marginBottom: "1.1rem" },
    label: {
      display: "block",
      fontSize: "12px",
      fontWeight: 500,
      color: "#888",
      marginBottom: "0.35rem",
      textTransform: "uppercase",
      letterSpacing: "0.05em",
    },
    input: {
      width: "100%",
      padding: "0.65rem 0.9rem",
      borderRadius: "10px",
      border: "1.5px solid #eee",
      fontSize: "14px",
      color: "#1a1a2e",
      background: "#fafafa",
      outline: "none",
      boxSizing: "border-box",
      transition: "border 0.2s",
    },
    readonlyInput: {
      width: "100%",
      padding: "0.65rem 0.9rem",
      borderRadius: "10px",
      border: "1.5px solid #f0f0f0",
      fontSize: "14px",
      color: "#aaa",
      background: "#f8f8f8",
      outline: "none",
      boxSizing: "border-box",
      fontFamily: "monospace",
    },
    textarea: {
      width: "100%",
      padding: "0.65rem 0.9rem",
      borderRadius: "10px",
      border: "1.5px solid #eee",
      fontSize: "14px",
      color: "#1a1a2e",
      background: "#fafafa",
      outline: "none",
      boxSizing: "border-box",
      resize: "vertical",
      minHeight: "80px",
      fontFamily: "'Inter', 'Segoe UI', sans-serif",
      transition: "border 0.2s",
    },
    select: {
      width: "100%",
      padding: "0.65rem 0.9rem",
      borderRadius: "10px",
      border: "1.5px solid #eee",
      fontSize: "14px",
      color: "#1a1a2e",
      background: "#fafafa",
      outline: "none",
      boxSizing: "border-box",
      transition: "border 0.2s",
    },
    saveBtn: {
      width: "100%",
      padding: "0.8rem",
      borderRadius: "10px",
      border: "none",
      background: saving
        ? "#a39dd4"
        : "linear-gradient(135deg, #534AB7 0%, #7B6FD4 100%)",
      color: "#fff",
      fontWeight: 600,
      fontSize: "14.5px",
      cursor: saving ? "not-allowed" : "pointer",
      marginTop: "0.5rem",
      letterSpacing: "0.01em",
    },
  };

  const focusOn = (e) => (e.target.style.border = "1.5px solid #534AB7");
  const focusOff = (e) => (e.target.style.border = "1.5px solid #eee");

  return (
    <div style={styles.page}>
      {/* ── Header ── */}
      <div style={styles.header}>
        <h2 style={styles.headerTitle}>My Profile</h2>
        <p style={styles.headerSub}>
          Manage your library membership information
        </p>
      </div>

      <div style={styles.layout}>
        {/* ── Left: Avatar Card ── */}
        <div>
          <div style={styles.card}>
            <div style={styles.avatarSection}>
              {/* Avatar */}
              <div style={styles.avatarWrapper}>
                {preview ? (
                  <img src={preview} alt="Profile" style={styles.avatar} />
                ) : (
                  <div style={styles.avatarPlaceholder}>👤</div>
                )}
              </div>

              {/* Name + badges */}
              <h3
                style={{
                  margin: "0 0 0.5rem",
                  fontSize: "16px",
                  fontWeight: 600,
                  color: "#1a1a2e",
                }}
              >
                {profile.name || "Your Name"}
              </h3>
              <span style={styles.memberIdBadge}>
                🪪 {profile.memberId || "—"}
              </span>
              <br />
              <span style={styles.memberTypeBadge}>
                🎓 {profile.membershipType}
              </span>

              <div style={styles.divider} />

              {/* Photo buttons */}
              <button
                style={styles.photoBtn(true)}
                onClick={() => galleryInputRef.current.click()}
              >
                📷 Upload Photo
              </button>
              <button
                style={styles.photoBtn(false)}
                onClick={() => cameraInputRef.current.click()}
              >
                📸 Open Camera
              </button>

              <input
                ref={cameraInputRef}
                type="file"
                accept="image/*"
                capture="user"
                onChange={handlePhotoChange}
                style={{ display: "none" }}
              />
              <input
                ref={galleryInputRef}
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
                style={{ display: "none" }}
              />

              <div style={styles.divider} />

              {/* Info summary */}
              <div style={{ width: "100%", textAlign: "left" }}>
                <div style={styles.infoRow}>
                  <span style={styles.infoIcon}>✉️</span>
                  {profile.email || "—"}
                </div>
                <div style={styles.infoRow}>
                  <span style={styles.infoIcon}>📞</span>
                  {profile.phone || "—"}
                </div>
                <div style={styles.infoRow}>
                  <span style={styles.infoIcon}>📍</span>
                  {profile.address || "—"}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Right: Form Card ── */}
        <div style={styles.card}>
          <p style={styles.sectionTitle}>Personal Information</p>

          {/* Member ID (readonly) */}
          <div style={styles.formGroupFull}>
            <label style={styles.label}>Library Member ID</label>
            <input
              style={styles.readonlyInput}
              type="text"
              value={profile.memberId}
              readOnly
            />
          </div>

          {/* Name + Phone */}
          <div style={styles.formGrid}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Full Name</label>
              <input
                style={styles.input}
                type="text"
                name="name"
                placeholder="Enter full name"
                value={profile.name}
                onChange={handleChange}
                onFocus={focusOn}
                onBlur={focusOff}
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Phone Number</label>
              <input
                style={styles.input}
                type="tel"
                name="phone"
                placeholder="Enter phone number"
                value={profile.phone}
                onChange={handleChange}
                onFocus={focusOn}
                onBlur={focusOff}
              />
            </div>
          </div>

          {/* Email */}
          <div style={styles.formGroupFull}>
            <label style={styles.label}>Email Address</label>
            <input
              style={styles.input}
              type="email"
              name="email"
              placeholder="Enter email address"
              value={profile.email}
              onChange={handleChange}
              onFocus={focusOn}
              onBlur={focusOff}
            />
          </div>

          {/* Membership Type */}
          <div style={styles.formGroupFull}>
            <label style={styles.label}>Membership Type</label>
            <select
              style={styles.select}
              name="membershipType"
              value={profile.membershipType}
              onChange={handleChange}
              onFocus={focusOn}
              onBlur={focusOff}
            >
              <option value="Student">Student</option>
              <option value="Faculty">Faculty</option>
              <option value="Public Member">Public Member</option>
            </select>
          </div>

          {/* Address */}
          <div style={styles.formGroupFull}>
            <label style={styles.label}>Address</label>
            <textarea
              style={styles.textarea}
              name="address"
              placeholder="Enter your address"
              value={profile.address}
              onChange={handleChange}
              onFocus={focusOn}
              onBlur={focusOff}
            />
          </div>

          {/* Save */}
          <button style={styles.saveBtn} onClick={handleSave} disabled={saving}>
            {saving ? "Saving..." : "Save Changes →"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
