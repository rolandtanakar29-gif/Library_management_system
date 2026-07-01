import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [borrows, setBorrows] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const isStaff = user.role === "admin" || user.role === "librarian";

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (isStaff) {
          const res = await api.get("/reports/stats");
          setStats(res.data.stats);
        }
        const borrowRes = await api.get("/borrows/my");
        setBorrows(borrowRes.data.borrows.slice(0, 5));
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const STAT_CARDS = stats
    ? [
        { label: "Total Books", value: stats.totalBooks, icon: "📚", color: "#534AB7", bg: "#f5f3ff" },
        { label: "Total Members", value: stats.totalUsers, icon: "👥", color: "#1D9E75", bg: "#f0faf6" },
        { label: "Total Borrows", value: stats.totalBorrows, icon: "📋", color: "#EF9F27", bg: "#fff8ec" },
        { label: "Pending Requests", value: stats.pendingBorrows, icon: "⏳", color: "#378ADD", bg: "#f0f6ff" },
        { label: "Overdue", value: stats.overdueBorrows, icon: "⚠️", color: "#E24B4A", bg: "#fff5f5" },
        { label: "Total Fines", value: `₹${stats.totalFines}`, icon: "💰", color: "#D85A30", bg: "#fff6f0" },
      ]
    : [];

  const STATUS_COLOR = {
    pending: { text: "#EF9F27", bg: "#fff8ec" },
    approved: { text: "#1D9E75", bg: "#f0faf6" },
    returned: { text: "#888", bg: "#f5f5f5" },
    overdue: { text: "#E24B4A", bg: "#fff5f5" },
  };

  // ── Styles ──
  const styles = {
    page: {
      minHeight: "100vh",
      background: "#f5f7fa",
      padding: "2rem",
      fontFamily: "'Inter', 'Segoe UI', sans-serif",
    },
    welcomeCard: {
      background: "linear-gradient(135deg, #534AB7 0%, #7B6FD4 100%)",
      borderRadius: "16px",
      padding: "2rem 2.25rem",
      color: "#fff",
      marginBottom: "2rem",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
    },
    welcomeName: {
      fontSize: "1.6rem",
      fontWeight: 700,
      margin: "0 0 0.25rem",
      letterSpacing: "-0.02em",
    },
    welcomeSub: {
      fontSize: "13px",
      opacity: 0.85,
      margin: 0,
    },
    welcomeBadge: {
      background: "rgba(255,255,255,0.18)",
      borderRadius: "10px",
      padding: "0.5rem 1rem",
      fontSize: "12px",
      fontWeight: 500,
      letterSpacing: "0.03em",
    },
    sectionTitle: {
      fontSize: "14px",
      fontWeight: 600,
      color: "#555",
      letterSpacing: "0.05em",
      textTransform: "uppercase",
      margin: "0 0 1rem",
    },
    statsGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: "1rem",
      marginBottom: "2rem",
    },
    statCard: (color, bg) => ({
      background: "#fff",
      borderRadius: "14px",
      padding: "1.5rem",
      boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
      borderLeft: `4px solid ${color}`,
      display: "flex",
      alignItems: "center",
      gap: "1rem",
    }),
    statIcon: (bg) => ({
      width: "48px",
      height: "48px",
      borderRadius: "12px",
      background: bg,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "1.4rem",
      flexShrink: 0,
    }),
    statValue: (color) => ({
      fontSize: "1.75rem",
      fontWeight: 700,
      color,
      margin: "0 0 0.1rem",
      lineHeight: 1,
    }),
    statLabel: {
      fontSize: "12px",
      color: "#888",
      margin: 0,
    },
    card: {
      background: "#fff",
      borderRadius: "14px",
      padding: "1.5rem",
      boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
      marginBottom: "2rem",
    },
    tableHead: {
      fontSize: "12px",
      color: "#888",
      fontWeight: 500,
      padding: "0.6rem 0.75rem",
      borderBottom: "1px solid #f0f0f0",
      textAlign: "left",
    },
    tableCell: {
      padding: "0.75rem",
      fontSize: "13px",
      borderBottom: "1px solid #f8f8f8",
      verticalAlign: "middle",
    },
    badge: (status) => ({
      background: STATUS_COLOR[status]?.bg || "#f5f5f5",
      color: STATUS_COLOR[status]?.text || "#888",
      padding: "2px 10px",
      borderRadius: "20px",
      fontSize: "11px",
      fontWeight: 500,
      display: "inline-block",
    }),
    quickActions: {
      display: "grid",
      gridTemplateColumns: "repeat(4, 1fr)",
      gap: "1rem",
      marginBottom: "2rem",
    },
    actionBtn: (color, bg) => ({
      background: "#fff",
      border: "1px solid #f0f0f0",
      borderRadius: "14px",
      padding: "1.25rem 1rem",
      cursor: "pointer",
      textAlign: "center",
      boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
      transition: "box-shadow 0.2s",
    }),
    actionIcon: (bg) => ({
      width: "44px",
      height: "44px",
      borderRadius: "12px",
      background: bg,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "1.3rem",
      margin: "0 auto 0.6rem",
    }),
    actionLabel: {
      fontSize: "12px",
      fontWeight: 500,
      color: "#333",
    },
    emptyText: {
      color: "#aaa",
      fontSize: "13px",
      textAlign: "center",
      padding: "1.5rem 0",
    },
  };

  const QUICK_ACTIONS = [
    { label: "Browse Books", icon: "📚", color: "#534AB7", bg: "#f5f3ff", path: "/books" },
    { label: "My Borrows", icon: "📋", color: "#1D9E75", bg: "#f0faf6", path: "/my-borrows" },
    { label: "Notifications", icon: "🔔", color: "#EF9F27", bg: "#fff8ec", path: "/notifications" },
    { label: "My Profile", icon: "👤", color: "#378ADD", bg: "#f0f6ff", path: "/profile" },
  ];

  return (
    <div style={styles.page}>

      {/* ── Welcome Banner ── */}
      <div style={styles.welcomeCard}>
        <div>
          <h2 style={styles.welcomeName}>Welcome back, {user.fullName?.split(" ")[0]} 👋</h2>
          <p style={styles.welcomeSub}>
            {isStaff ? "Here's your library overview for today." : "What would you like to do today?"}
          </p>
        </div>
        <div>
          <div style={styles.welcomeBadge}>🪪 {user.memberId}</div>
          <div style={{ ...styles.welcomeBadge, marginTop: "0.5rem", textTransform: "capitalize" }}>
            🔖 {user.role}
          </div>
        </div>
      </div>

      {/* ── Stats Grid (admin/librarian only) ── */}
      {isStaff && stats && (
        <>
          <p style={styles.sectionTitle}>Overview</p>
          <div style={styles.statsGrid}>
            {STAT_CARDS.map((s) => (
              <div key={s.label} style={styles.statCard(s.color, s.bg)}>
                <div style={styles.statIcon(s.bg)}>{s.icon}</div>
                <div>
                  <p style={styles.statValue(s.color)}>{s.value}</p>
                  <p style={styles.statLabel}>{s.label}</p>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* ── Quick Actions ── */}
      <p style={styles.sectionTitle}>Quick Actions</p>
      <div style={styles.quickActions}>
        {QUICK_ACTIONS.map((a) => (
          <div key={a.label} style={styles.actionBtn(a.color, a.bg)} onClick={() => navigate(a.path)}>
            <div style={styles.actionIcon(a.bg)}>{a.icon}</div>
            <p style={styles.actionLabel}>{a.label}</p>
          </div>
        ))}
      </div>

      {/* ── Recent Borrows ── */}
      <p style={styles.sectionTitle}>Recent Borrows</p>
      <div style={styles.card}>
        {loading ? (
          <p style={styles.emptyText}>Loading...</p>
        ) : borrows.length === 0 ? (
          <p style={styles.emptyText}>No borrow history yet.</p>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                {["Book", "Borrowed", "Due Date", "Status", "Fine"].map((h) => (
                  <th key={h} style={styles.tableHead}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {borrows.map((b) => (
                <tr key={b._id}>
                  <td style={styles.tableCell}>
                    <strong style={{ fontSize: "13px" }}>{b.book?.title}</strong>
                    <br />
                    <span style={{ fontSize: "11px", color: "#aaa" }}>{b.book?.author}</span>
                  </td>
                  <td style={{ ...styles.tableCell, color: "#888" }}>
                    {new Date(b.borrowedAt).toLocaleDateString()}
                  </td>
                  <td style={{ ...styles.tableCell, color: "#888" }}>
                    {new Date(b.dueDate).toLocaleDateString()}
                  </td>
                  <td style={styles.tableCell}>
                    <span style={styles.badge(b.status)}>{b.status}</span>
                  </td>
                  <td style={{ ...styles.tableCell, color: b.fine > 0 ? "#E24B4A" : "#aaa" }}>
                    {b.fine > 0 ? `₹${b.fine}` : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

    </div>
  );
};

export default Dashboard;