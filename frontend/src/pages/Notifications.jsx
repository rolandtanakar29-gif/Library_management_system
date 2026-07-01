import React, { useEffect, useState } from "react";
import api from "../api/api";

const TYPE_CONFIG = {
  due_date: { icon: "📅", color: "#EF9F27", bg: "#fff8ec", label: "Due Date" },
  overdue:  { icon: "⚠️", color: "#E24B4A", bg: "#fff5f5", label: "Overdue"  },
  approved: { icon: "✅", color: "#1D9E75", bg: "#f0faf6", label: "Approved" },
  returned: { icon: "📦", color: "#534AB7", bg: "#f5f3ff", label: "Returned" },
  general:  { icon: "🔔", color: "#378ADD", bg: "#f0f6ff", label: "General"  },
};

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  const fetchNotifications = async () => {
    try {
      setLoading(true);
      const res = await api.get("/notifications");
      setNotifications(res.data.notifications);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchNotifications(); }, []);

  const markAll = async () => {
    await api.put("/notifications/read-all");
    fetchNotifications();
  };

  const markOne = async (id) => {
    await api.put(`/notifications/${id}/read`);
    setNotifications((prev) =>
      prev.map((n) => (n._id === id ? { ...n, isRead: true } : n))
    );
  };

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const filtered = notifications.filter((n) => {
    if (filter === "unread") return !n.isRead;
    if (filter === "read") return n.isRead;
    return true;
  });

  const timeAgo = (date) => {
    const diff = Math.floor((Date.now() - new Date(date)) / 1000);
    if (diff < 60) return "just now";
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return new Date(date).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
  };

  // ── Styles ──
  const styles = {
    page: {
      minHeight: "100vh",
      background: "#f5f7fa",
      padding: "2rem",
      fontFamily: "'Inter', 'Segoe UI', sans-serif",
    },
    topRow: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-start",
      marginBottom: "1.75rem",
    },
    title: {
      fontSize: "1.5rem",
      fontWeight: 700,
      color: "#1a1a2e",
      margin: "0 0 0.25rem",
      letterSpacing: "-0.02em",
      display: "flex",
      alignItems: "center",
      gap: "0.6rem",
    },
    unreadBadge: {
      background: "#E24B4A",
      color: "#fff",
      fontSize: "11px",
      fontWeight: 700,
      padding: "1px 7px",
      borderRadius: "20px",
      display: "inline-block",
    },
    subtitle: { fontSize: "13px", color: "#888", margin: 0 },
    markAllBtn: {
      background: "#fff",
      border: "1.5px solid #eee",
      borderRadius: "10px",
      padding: "0.5rem 1.1rem",
      cursor: "pointer",
      fontSize: "13px",
      fontWeight: 500,
      color: "#534AB7",
      boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
      transition: "border 0.2s",
    },
    filterRow: {
      display: "flex",
      gap: "0.5rem",
      marginBottom: "1.5rem",
    },
    filterBtn: (active) => ({
      padding: "0.4rem 1rem",
      borderRadius: "20px",
      border: active ? "none" : "1.5px solid #eee",
      background: active ? "linear-gradient(135deg, #534AB7, #7B6FD4)" : "#fff",
      color: active ? "#fff" : "#666",
      fontSize: "12px",
      fontWeight: 500,
      cursor: "pointer",
      transition: "all 0.2s",
    }),
    list: { display: "flex", flexDirection: "column", gap: "0.75rem" },
    notifCard: (isRead) => ({
      background: "#fff",
      borderRadius: "14px",
      padding: "1.1rem 1.25rem",
      boxShadow: isRead
        ? "0 1px 4px rgba(0,0,0,0.04)"
        : "0 2px 12px rgba(83,74,183,0.10)",
      border: isRead ? "1px solid #f0f0f0" : "1px solid #e0dbff",
      display: "flex",
      alignItems: "flex-start",
      gap: "1rem",
      position: "relative",
      transition: "box-shadow 0.2s",
      cursor: "default",
    }),
    iconWrapper: (type) => ({
      width: "42px",
      height: "42px",
      borderRadius: "12px",
      background: TYPE_CONFIG[type]?.bg || "#f5f5f5",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "1.2rem",
      flexShrink: 0,
    }),
    notifContent: { flex: 1 },
    notifHeader: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-start",
      marginBottom: "0.2rem",
    },
    notifTitle: (isRead) => ({
      fontSize: "14px",
      fontWeight: isRead ? 500 : 700,
      color: "#1a1a2e",
      margin: 0,
    }),
    timeText: {
      fontSize: "11px",
      color: "#bbb",
      whiteSpace: "nowrap",
      marginLeft: "1rem",
      marginTop: "2px",
    },
    notifMessage: {
      fontSize: "13px",
      color: "#666",
      margin: "0.2rem 0 0.5rem",
      lineHeight: 1.5,
    },
    notifFooter: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
    },
    typeBadge: (type) => ({
      background: TYPE_CONFIG[type]?.bg || "#f5f5f5",
      color: TYPE_CONFIG[type]?.color || "#888",
      fontSize: "10px",
      fontWeight: 600,
      padding: "2px 8px",
      borderRadius: "20px",
      display: "inline-block",
      letterSpacing: "0.03em",
    }),
    markReadBtn: {
      background: "none",
      border: "none",
      fontSize: "11px",
      color: "#534AB7",
      cursor: "pointer",
      padding: 0,
      fontWeight: 500,
    },
    unreadDot: {
      position: "absolute",
      top: "1rem",
      right: "1rem",
      width: "8px",
      height: "8px",
      borderRadius: "50%",
      background: "#534AB7",
    },
    emptyState: {
      background: "#fff",
      borderRadius: "16px",
      padding: "4rem 2rem",
      textAlign: "center",
      boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
    },
    emptyIcon: { fontSize: "3rem", marginBottom: "1rem" },
    emptyTitle: { fontSize: "16px", fontWeight: 600, color: "#333", margin: "0 0 0.5rem" },
    emptyText: { fontSize: "13px", color: "#aaa", margin: 0 },
    loadingCard: {
      background: "#fff",
      borderRadius: "14px",
      padding: "1.1rem 1.25rem",
      boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
      display: "flex",
      gap: "1rem",
      marginBottom: "0.75rem",
    },
    skeletonIcon: {
      width: "42px",
      height: "42px",
      borderRadius: "12px",
      background: "#f0f0f0",
      flexShrink: 0,
    },
    skeletonLine: (w) => ({
      height: "12px",
      borderRadius: "6px",
      background: "#f0f0f0",
      marginBottom: "0.5rem",
      width: w,
    }),
  };

  return (
    <div style={styles.page}>

      {/* ── Top Row ── */}
      <div style={styles.topRow}>
        <div>
          <h2 style={styles.title}>
            🔔 Notifications
            {unreadCount > 0 && (
              <span style={styles.unreadBadge}>{unreadCount}</span>
            )}
          </h2>
          <p style={styles.subtitle}>
            {unreadCount > 0
              ? `You have ${unreadCount} unread notification${unreadCount > 1 ? "s" : ""}`
              : "You're all caught up!"}
          </p>
        </div>
        {unreadCount > 0 && (
          <button
            style={styles.markAllBtn}
            onClick={markAll}
            onMouseEnter={(e) => (e.target.style.border = "1.5px solid #534AB7")}
            onMouseLeave={(e) => (e.target.style.border = "1.5px solid #eee")}
          >
            ✓ Mark all as read
          </button>
        )}
      </div>

      {/* ── Filter Pills ── */}
      <div style={styles.filterRow}>
        {[
          { key: "all",    label: `All (${notifications.length})` },
          { key: "unread", label: `Unread (${unreadCount})` },
          { key: "read",   label: `Read (${notifications.length - unreadCount})` },
        ].map((f) => (
          <button
            key={f.key}
            style={styles.filterBtn(filter === f.key)}
            onClick={() => setFilter(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* ── Loading Skeletons ── */}
      {loading ? (
        [...Array(4)].map((_, i) => (
          <div key={i} style={styles.loadingCard}>
            <div style={styles.skeletonIcon} />
            <div style={{ flex: 1 }}>
              <div style={styles.skeletonLine("60%")} />
              <div style={styles.skeletonLine("90%")} />
              <div style={styles.skeletonLine("40%")} />
            </div>
          </div>
        ))

      ) : filtered.length === 0 ? (

        /* ── Empty State ── */
        <div style={styles.emptyState}>
          <div style={styles.emptyIcon}>🔕</div>
          <p style={styles.emptyTitle}>
            {filter === "unread" ? "No unread notifications" : "No notifications yet"}
          </p>
          <p style={styles.emptyText}>
            {filter === "unread"
              ? "You've read everything — you're all caught up!"
              : "We'll notify you about due dates, approvals, and more."}
          </p>
        </div>

      ) : (

        /* ── Notification List ── */
        <div style={styles.list}>
          {filtered.map((n) => (
            <div
              key={n._id}
              style={styles.notifCard(n.isRead)}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.10)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = n.isRead
                  ? "0 1px 4px rgba(0,0,0,0.04)"
                  : "0 2px 12px rgba(83,74,183,0.10)";
              }}
            >
              {/* Unread dot */}
              {!n.isRead && <div style={styles.unreadDot} />}

              {/* Icon */}
              <div style={styles.iconWrapper(n.type)}>
                {TYPE_CONFIG[n.type]?.icon || "🔔"}
              </div>

              {/* Content */}
              <div style={styles.notifContent}>
                <div style={styles.notifHeader}>
                  <p style={styles.notifTitle(n.isRead)}>{n.title}</p>
                  <span style={styles.timeText}>{timeAgo(n.createdAt)}</span>
                </div>
                <p style={styles.notifMessage}>{n.message}</p>
                <div style={styles.notifFooter}>
                  <span style={styles.typeBadge(n.type)}>
                    {TYPE_CONFIG[n.type]?.label || "General"}
                  </span>
                  {!n.isRead && (
                    <button style={styles.markReadBtn} onClick={() => markOne(n._id)}>
                      Mark as read
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Notifications;