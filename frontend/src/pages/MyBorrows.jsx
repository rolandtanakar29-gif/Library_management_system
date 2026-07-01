import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

const STATUS = {
  pending:  { text: "#EF9F27", bg: "#fff8ec", label: "⏳ Pending" },
  approved: { text: "#1D9E75", bg: "#f0faf6", label: "✅ Approved" },
  returned: { text: "#888",    bg: "#f5f5f5", label: "📦 Returned" },
  overdue:  { text: "#E24B4A", bg: "#fff5f5", label: "⚠️ Overdue" },
};

const MyBorrows = () => {
  const navigate = useNavigate();
  const [borrows, setBorrows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    api.get("/borrows/my")
      .then((res) => setBorrows(res.data.borrows))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filtered = filter ? borrows.filter((b) => b.status === filter) : borrows;

  const counts = borrows.reduce((acc, b) => {
    acc[b.status] = (acc[b.status] || 0) + 1;
    return acc;
  }, {});

  const totalFines = borrows.reduce((sum, b) => sum + (b.fine || 0), 0);

  // ── Styles ──
  const styles = {
    page: {
      minHeight: "100vh",
      background: "#f5f7fa",
      padding: "2rem",
      fontFamily: "'Inter', 'Segoe UI', sans-serif",
    },
    header: { marginBottom: "1.75rem" },
    title: {
      fontSize: "1.5rem",
      fontWeight: 700,
      color: "#1a1a2e",
      margin: "0 0 0.25rem",
      letterSpacing: "-0.02em",
    },
    subtitle: { fontSize: "13px", color: "#888", margin: 0 },
    summaryGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(4, 1fr)",
      gap: "1rem",
      marginBottom: "1.75rem",
    },
    summaryCard: (color, bg) => ({
      background: "#fff",
      borderRadius: "14px",
      padding: "1.25rem",
      boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
      borderLeft: `4px solid ${color}`,
    }),
    summaryValue: (color) => ({
      fontSize: "1.75rem",
      fontWeight: 700,
      color,
      margin: "0 0 0.1rem",
      lineHeight: 1,
    }),
    summaryLabel: {
      fontSize: "12px",
      color: "#888",
      margin: 0,
    },
    filterRow: {
      display: "flex",
      gap: "0.5rem",
      marginBottom: "1.25rem",
      flexWrap: "wrap",
    },
    filterBtn: (active, color) => ({
      padding: "0.4rem 1rem",
      borderRadius: "20px",
      border: active ? "none" : "1.5px solid #eee",
      background: active ? (color || "#534AB7") : "#fff",
      color: active ? "#fff" : "#666",
      fontSize: "12px",
      fontWeight: 500,
      cursor: "pointer",
      transition: "all 0.2s",
    }),
    card: {
      background: "#fff",
      borderRadius: "16px",
      boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
      overflow: "hidden",
    },
    tableHead: {
      fontSize: "11px",
      fontWeight: 600,
      color: "#aaa",
      padding: "0.85rem 1rem",
      textAlign: "left",
      letterSpacing: "0.06em",
      textTransform: "uppercase",
      borderBottom: "1px solid #f5f5f5",
      background: "#fafafa",
    },
    tableCell: {
      padding: "1rem",
      fontSize: "13px",
      borderBottom: "1px solid #f8f8f8",
      verticalAlign: "middle",
      color: "#333",
    },
    bookCover: {
      width: "36px",
      height: "50px",
      borderRadius: "4px",
      objectFit: "cover",
      flexShrink: 0,
    },
    bookCoverPlaceholder: {
      width: "36px",
      height: "50px",
      borderRadius: "4px",
      background: "linear-gradient(135deg, #f5f3ff, #e0dbff)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "1.1rem",
      flexShrink: 0,
    },
    badge: (status) => ({
      background: STATUS[status]?.bg || "#f5f5f5",
      color: STATUS[status]?.text || "#888",
      padding: "3px 10px",
      borderRadius: "20px",
      fontSize: "11px",
      fontWeight: 600,
      display: "inline-block",
      whiteSpace: "nowrap",
    }),
    dueDateCell: (isOverdue) => ({
      padding: "1rem",
      fontSize: "13px",
      borderBottom: "1px solid #f8f8f8",
      verticalAlign: "middle",
      color: isOverdue ? "#E24B4A" : "#333",
      fontWeight: isOverdue ? 500 : 400,
    }),
    fineChip: {
      background: "#fff5f5",
      color: "#E24B4A",
      padding: "3px 10px",
      borderRadius: "20px",
      fontSize: "12px",
      fontWeight: 600,
      display: "inline-block",
    },
    emptyState: {
      textAlign: "center",
      padding: "4rem 2rem",
    },
    emptyIcon: { fontSize: "3rem", marginBottom: "1rem" },
    emptyTitle: { fontSize: "16px", fontWeight: 600, color: "#333", margin: "0 0 0.5rem" },
    emptyText: { fontSize: "13px", color: "#aaa", margin: "0 0 1.5rem" },
    browseBtn: {
      background: "linear-gradient(135deg, #534AB7, #7B6FD4)",
      color: "#fff",
      border: "none",
      borderRadius: "10px",
      padding: "0.65rem 1.5rem",
      fontSize: "13px",
      fontWeight: 600,
      cursor: "pointer",
    },
  };

  const isOverdue = (dueDate, status) =>
    status !== "returned" && new Date(dueDate) < new Date();

  return (
    <div style={styles.page}>

      {/* ── Header ── */}
      <div style={styles.header}>
        <h2 style={styles.title}>My Borrows</h2>
        <p style={styles.subtitle}>Track your borrowed books and due dates</p>
      </div>

      {/* ── Summary Cards ── */}
      {!loading && borrows.length > 0 && (
        <div style={styles.summaryGrid}>
          {[
            { label: "Total Borrowed", value: borrows.length, color: "#534AB7" },
            { label: "Active",         value: (counts.approved || 0), color: "#1D9E75" },
            { label: "Pending",        value: (counts.pending || 0),  color: "#EF9F27" },
            { label: "Total Fines",    value: `₹${totalFines}`,       color: "#E24B4A" },
          ].map((s) => (
            <div key={s.label} style={styles.summaryCard(s.color)}>
              <p style={styles.summaryValue(s.color)}>{s.value}</p>
              <p style={styles.summaryLabel}>{s.label}</p>
            </div>
          ))}
        </div>
      )}

      {/* ── Filter Pills ── */}
      {!loading && borrows.length > 0 && (
        <div style={styles.filterRow}>
          {[
            { key: "",         label: "All",      color: "#534AB7" },
            { key: "pending",  label: "Pending",  color: "#EF9F27" },
            { key: "approved", label: "Approved", color: "#1D9E75" },
            { key: "returned", label: "Returned", color: "#888"    },
            { key: "overdue",  label: "Overdue",  color: "#E24B4A" },
          ].map((f) => (
            <button
              key={f.key}
              style={styles.filterBtn(filter === f.key, f.color)}
              onClick={() => setFilter(f.key)}
            >
              {f.label} {f.key && counts[f.key] ? `(${counts[f.key]})` : ""}
            </button>
          ))}
        </div>
      )}

      {/* ── Table ── */}
      {loading ? (
        <div style={{ ...styles.card, padding: "2rem", textAlign: "center", color: "#aaa", fontSize: "14px" }}>
          Loading your borrows...
        </div>
      ) : filtered.length === 0 ? (
        <div style={styles.card}>
          <div style={styles.emptyState}>
            <div style={styles.emptyIcon}>📚</div>
            <p style={styles.emptyTitle}>No borrows yet</p>
            <p style={styles.emptyText}>
              {filter ? `No ${filter} borrows found.` : "You haven't borrowed any books yet."}
            </p>
            <button style={styles.browseBtn} onClick={() => navigate("/books")}>
              Browse Books →
            </button>
          </div>
        </div>
      ) : (
        <div style={styles.card}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                {["Book", "Borrowed On", "Due Date", "Status", "Fine"].map((h) => (
                  <th key={h} style={styles.tableHead}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((b) => (
                <tr
                  key={b._id}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "#fafafa")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                >
                  {/* Book */}
                  <td style={styles.tableCell}>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                      {b.book?.cover ? (
                        <img src={b.book.cover} alt="" style={styles.bookCover} />
                      ) : (
                        <div style={styles.bookCoverPlaceholder}>📖</div>
                      )}
                      <div>
                        <strong style={{ fontSize: "13px", color: "#1a1a2e" }}>{b.book?.title}</strong>
                        <br />
                        <span style={{ fontSize: "11px", color: "#aaa" }}>{b.book?.author}</span>
                      </div>
                    </div>
                  </td>

                  {/* Borrowed On */}
                  <td style={styles.tableCell}>
                    {new Date(b.borrowedAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                  </td>

                  {/* Due Date */}
                  <td style={styles.dueDateCell(isOverdue(b.dueDate, b.status))}>
                    {new Date(b.dueDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                    {isOverdue(b.dueDate, b.status) && (
                      <span style={{ display: "block", fontSize: "10px", color: "#E24B4A" }}>Overdue</span>
                    )}
                  </td>

                  {/* Status */}
                  <td style={styles.tableCell}>
                    <span style={styles.badge(b.status)}>
                      {STATUS[b.status]?.label || b.status}
                    </span>
                  </td>

                  {/* Fine */}
                  <td style={styles.tableCell}>
                    {b.fine > 0
                      ? <span style={styles.fineChip}>₹{b.fine}</span>
                      : <span style={{ color: "#ccc" }}>—</span>
                    }
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default MyBorrows;