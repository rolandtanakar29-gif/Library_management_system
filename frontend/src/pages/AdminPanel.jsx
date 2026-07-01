import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

const STATUS_COLOR = {
  pending:  "#EF9F27",
  approved: "#1D9E75",
  returned: "#888",
  overdue:  "#E24B4A",
};

const ROLE_CONFIG = {
  admin:     { color: "#E24B4A", bg: "#fff5f5", label: "Admin"     },
  librarian: { color: "#EF9F27", bg: "#fff8ec", label: "Librarian" },
  member:    { color: "#1D9E75", bg: "#f0faf6", label: "Member"    },
};

const TAB_LIST = ["Stats", "Books", "Borrows", "Users"];

const AdminPanel = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const [tab, setTab] = useState("Stats");
  const [stats, setStats] = useState(null);
  const [statsLoading, setStatsLoading] = useState(false); // ✅ separate loading for stats
  const [statsError, setStatsError] = useState(false);     // ✅ error state for stats
  const [books, setBooks] = useState([]);
  const [borrows, setBorrows] = useState([]);
  const [users, setUsers] = useState([]);
  const [borrowFilter, setBorrowFilter] = useState("");
  const [bookSearch, setBookSearch] = useState("");
  const [userSearch, setUserSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [updatingRole, setUpdatingRole] = useState(null);

  useEffect(() => {
    if (user.role !== "admin" && user.role !== "librarian") {
      navigate("/dashboard");
    }
  }, []);

  // ✅ fetchStats now has its own loading + error state
  const fetchStats = useCallback(async () => {
    try {
      setStatsLoading(true);
      setStatsError(false);
      const res = await api.get("/reports/stats");
      setStats(res.data.stats);
    } catch (e) {
      console.error("Stats fetch failed:", e.response?.data || e.message);
      setStatsError(true);
    } finally {
      setStatsLoading(false);
    }
  }, []);

  const fetchBooks = useCallback(async () => {
    try {
      setLoading(true);
      const res = await api.get(`/books?search=${bookSearch}&limit=50`);
      setBooks(res.data.books);
    } catch (e) { console.error(e); } finally { setLoading(false); }
  }, [bookSearch]);

  const fetchBorrows = useCallback(async () => {
    try {
      setLoading(true);
      const query = borrowFilter ? `?status=${borrowFilter}` : "";
      const res = await api.get(`/borrows/all${query}`);
      setBorrows(res.data.borrows);
    } catch (e) { console.error(e); } finally { setLoading(false); }
  }, [borrowFilter]);

  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      const res = await api.get("/user/all");
      setUsers(res.data.users);
    } catch (e) { console.error(e); } finally { setLoading(false); }
  }, []);

  // ✅ Runs on mount AND whenever tab/filters change
  useEffect(() => {
    if (tab === "Stats")   fetchStats();
    if (tab === "Books")   fetchBooks();
    if (tab === "Borrows") fetchBorrows();
    if (tab === "Users")   fetchUsers();
  }, [tab, fetchStats, fetchBooks, fetchBorrows, fetchUsers]);

  const handleApproveBorrow = async (id) => {
    try {
      await api.put(`/borrows/${id}/approve`);
      fetchBorrows();
    } catch (e) { alert(e.response?.data?.message || "Failed."); }
  };

  const handleReturnBorrow = async (id) => {
    try {
      const res = await api.put(`/borrows/${id}/return`);
      alert(res.data.fine > 0 ? `Returned. Fine: ₹${res.data.fine}` : "Returned successfully.");
      fetchBorrows();
    } catch (e) { alert(e.response?.data?.message || "Failed."); }
  };

  const handleDeleteBook = async (id) => {
    if (!confirm("Delete this book?")) return;
    try {
      await api.delete(`/books/${id}`);
      fetchBooks();
    } catch (e) { alert(e.response?.data?.message || "Failed."); }
  };

  const handleRoleChange = async (userId, newRole) => {
    if (!confirm(`Change this user's role to "${newRole}"?`)) return;
    try {
      setUpdatingRole(userId);
      await api.put(`/user/${userId}/role`, { role: newRole });
      setUsers((prev) =>
        prev.map((u) => (u._id === userId ? { ...u, role: newRole } : u))
      );
    } catch (e) {
      alert(e.response?.data?.message || "Failed to update role.");
    } finally {
      setUpdatingRole(null);
    }
  };

  const filteredUsers = users.filter((u) =>
    u.fullName?.toLowerCase().includes(userSearch.toLowerCase()) ||
    u.email?.toLowerCase().includes(userSearch.toLowerCase()) ||
    u.memberId?.toLowerCase().includes(userSearch.toLowerCase())
  );

  // ── Styles ──
  const styles = {
    page: {
      minHeight: "100vh",
      background: "#f5f7fa",
      padding: "2rem",
      fontFamily: "'Inter', 'Segoe UI', sans-serif",
    },
    headerRow: {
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
    },
    subtitle: { fontSize: "13px", color: "#888", margin: 0 },
    roleBadge: {
      display: "inline-block",
      background: ROLE_CONFIG[user.role]?.bg || "#f5f5f5",
      color: ROLE_CONFIG[user.role]?.color || "#888",
      fontSize: "12px",
      fontWeight: 600,
      padding: "3px 12px",
      borderRadius: "20px",
      marginTop: "0.5rem",
    },
    tabRow: {
      display: "flex",
      gap: "0",
      marginBottom: "2rem",
      borderBottom: "1px solid #eee",
    },
    tabBtn: (active) => ({
      background: "none",
      border: "none",
      borderBottom: active ? "2px solid #534AB7" : "2px solid transparent",
      padding: "0.65rem 1.5rem",
      cursor: "pointer",
      fontWeight: active ? 600 : 400,
      color: active ? "#534AB7" : "#888",
      fontSize: "14px",
      marginBottom: "-1px",
      transition: "all 0.2s",
    }),
    statsGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: "1rem",
      marginBottom: "2rem",
    },
    statCard: (color) => ({
      background: "#fff",
      borderRadius: "14px",
      padding: "1.5rem",
      boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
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
    statLabel: { fontSize: "12px", color: "#888", margin: 0 },
    card: {
      background: "#fff",
      borderRadius: "16px",
      boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
      overflow: "hidden",
    },
    toolRow: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "1rem",
      gap: "1rem",
    },
    searchInput: {
      padding: "0.6rem 1rem",
      borderRadius: "10px",
      border: "1.5px solid #eee",
      fontSize: "13px",
      outline: "none",
      width: "280px",
      background: "#fafafa",
    },
    addBtn: {
      background: "linear-gradient(135deg, #534AB7, #7B6FD4)",
      color: "#fff",
      border: "none",
      borderRadius: "10px",
      padding: "0.55rem 1.1rem",
      fontSize: "13px",
      fontWeight: 600,
      cursor: "pointer",
    },
    th: {
      padding: "0.85rem 1rem",
      fontSize: "11px",
      color: "#aaa",
      fontWeight: 600,
      textAlign: "left",
      borderBottom: "1px solid #f5f5f5",
      background: "#fafafa",
      textTransform: "uppercase",
      letterSpacing: "0.05em",
    },
    td: {
      padding: "0.9rem 1rem",
      fontSize: "13px",
      borderBottom: "1px solid #f8f8f8",
      verticalAlign: "middle",
      color: "#333",
    },
    badge: (color, bg) => ({
      background: bg,
      color,
      padding: "3px 10px",
      borderRadius: "20px",
      fontSize: "11px",
      fontWeight: 600,
      display: "inline-block",
    }),
    actionBtn: (color) => ({
      background: color,
      color: "#fff",
      border: "none",
      borderRadius: "8px",
      padding: "0.35rem 0.85rem",
      cursor: "pointer",
      fontSize: "12px",
      fontWeight: 500,
    }),
    filterPills: {
      display: "flex",
      gap: "0.5rem",
      marginBottom: "1rem",
      flexWrap: "wrap",
    },
    pill: (active, color) => ({
      padding: "0.35rem 0.9rem",
      borderRadius: "20px",
      border: active ? "none" : "1.5px solid #eee",
      background: active ? (color || "#534AB7") : "#fff",
      color: active ? "#fff" : "#666",
      fontSize: "12px",
      fontWeight: 500,
      cursor: "pointer",
    }),
    roleSelect: (role) => ({
      padding: "0.35rem 0.6rem",
      borderRadius: "8px",
      border: `1.5px solid ${ROLE_CONFIG[role]?.color || "#eee"}`,
      background: ROLE_CONFIG[role]?.bg || "#f5f5f5",
      color: ROLE_CONFIG[role]?.color || "#333",
      fontSize: "12px",
      fontWeight: 600,
      cursor: "pointer",
      outline: "none",
    }),
    emptyRow: {
      padding: "3rem",
      textAlign: "center",
      color: "#aaa",
      fontSize: "14px",
    },
    // ✅ loading/error state styles
    centerBox: {
      textAlign: "center",
      padding: "3rem 2rem",
      color: "#aaa",
    },
    retryBtn: {
      marginTop: "1rem",
      background: "linear-gradient(135deg, #534AB7, #7B6FD4)",
      color: "#fff",
      border: "none",
      borderRadius: "10px",
      padding: "0.55rem 1.25rem",
      fontSize: "13px",
      fontWeight: 600,
      cursor: "pointer",
    },
  };

  const STAT_CARDS = stats
    ? [
        { label: "Total Books",      value: stats.totalBooks,       icon: "📚", color: "#534AB7", bg: "#f5f3ff" },
        { label: "Total Members",    value: stats.totalUsers,       icon: "👥", color: "#1D9E75", bg: "#f0faf6" },
        { label: "Total Borrows",    value: stats.totalBorrows,     icon: "📋", color: "#EF9F27", bg: "#fff8ec" },
        { label: "Pending Requests", value: stats.pendingBorrows,   icon: "⏳", color: "#378ADD", bg: "#f0f6ff" },
        { label: "Overdue",          value: stats.overdueBorrows,   icon: "⚠️", color: "#E24B4A", bg: "#fff5f5" },
        { label: "Total Fines",      value: `₹${stats.totalFines}`, icon: "💰", color: "#D85A30", bg: "#fff6f0" },
      ]
    : [];

  return (
    <div style={styles.page}>

      {/* ── Header ── */}
      <div style={styles.headerRow}>
        <div>
          <h2 style={styles.title}>Admin Panel</h2>
          <p style={styles.subtitle}>
            Logged in as <strong>{user.fullName}</strong>
          </p>
          <span style={styles.roleBadge}>
            {ROLE_CONFIG[user.role]?.label || user.role}
          </span>
        </div>
      </div>

      {/* ── Tabs ── */}
      <div style={styles.tabRow}>
        {TAB_LIST.map((t) => (
          <button key={t} style={styles.tabBtn(tab === t)} onClick={() => setTab(t)}>
            {t === "Stats"   && "📊 "}
            {t === "Books"   && "📚 "}
            {t === "Borrows" && "📋 "}
            {t === "Users"   && "👥 "}
            {t}
          </button>
        ))}
      </div>

      {/* ══════════════════════════════════════════ */}
      {/* TAB: Stats — ✅ fixed blank screen        */}
      {/* ══════════════════════════════════════════ */}
      {tab === "Stats" && (
        <>
          {statsLoading ? (
            <div style={styles.centerBox}>
              <p style={{ fontSize: "2rem" }}>📊</p>
              <p style={{ fontSize: "14px" }}>Loading stats...</p>
            </div>
          ) : statsError ? (
            <div style={styles.centerBox}>
              <p style={{ fontSize: "2rem" }}>⚠️</p>
              <p style={{ fontSize: "14px" }}>Failed to load stats.</p>
              <button style={styles.retryBtn} onClick={fetchStats}>
                Retry
              </button>
            </div>
          ) : stats ? (
            <div style={styles.statsGrid}>
              {STAT_CARDS.map((s) => (
                <div key={s.label} style={styles.statCard(s.color)}>
                  <div style={styles.statIcon(s.bg)}>{s.icon}</div>
                  <div>
                    <p style={styles.statValue(s.color)}>{s.value}</p>
                    <p style={styles.statLabel}>{s.label}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : null}
        </>
      )}

      {/* ══════════════════════════════════════════ */}
      {/* TAB: Books                                */}
      {/* ══════════════════════════════════════════ */}
      {tab === "Books" && (
        <>
          <div style={styles.toolRow}>
            <input
              style={styles.searchInput}
              type="text"
              placeholder="🔍 Search books..."
              value={bookSearch}
              onChange={(e) => setBookSearch(e.target.value)}
            />
            <button style={styles.addBtn} onClick={() => navigate("/books/add")}>
              + Add Book
            </button>
          </div>
          <div style={styles.card}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  {["Cover", "Title", "Author", "ISBN", "Category", "Copies", "Actions"].map((h) => (
                    <th key={h} style={styles.th}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan={7} style={styles.emptyRow}>Loading...</td></tr>
                ) : books.length === 0 ? (
                  <tr><td colSpan={7} style={styles.emptyRow}>No books found.</td></tr>
                ) : books.map((book) => (
                  <tr
                    key={book._id}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "#fafafa")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                  >
                    <td style={styles.td}>
                      {book.cover
                        ? <img src={book.cover} alt="" style={{ width: "36px", height: "50px", objectFit: "cover", borderRadius: "4px" }} />
                        : <div style={{ width: "36px", height: "50px", background: "#f5f3ff", borderRadius: "4px", display: "flex", alignItems: "center", justifyContent: "center" }}>📖</div>
                      }
                    </td>
                    <td style={{ ...styles.td, fontWeight: 600, color: "#1a1a2e" }}>{book.title}</td>
                    <td style={{ ...styles.td, color: "#888" }}>{book.author}</td>
                    <td style={{ ...styles.td, fontSize: "12px", color: "#aaa", fontFamily: "monospace" }}>{book.isbn || "—"}</td>
                    <td style={styles.td}>
                      {book.category
                        ? <span style={styles.badge("#534AB7", "#f5f3ff")}>{book.category}</span>
                        : <span style={{ color: "#ccc" }}>—</span>
                      }
                    </td>
                    <td style={styles.td}>
                      <span style={styles.badge(
                        book.availableCopies > 0 ? "#1D9E75" : "#E24B4A",
                        book.availableCopies > 0 ? "#f0faf6" : "#fff5f5"
                      )}>
                        {book.availableCopies}/{book.totalCopies}
                      </span>
                    </td>
                    <td style={styles.td}>
                      <div style={{ display: "flex", gap: "0.4rem" }}>
                        <button style={styles.actionBtn("#1D9E75")} onClick={() => navigate(`/books/edit/${book._id}`)}>Edit</button>
                        {user.role === "admin" && (
                          <button style={styles.actionBtn("#E24B4A")} onClick={() => handleDeleteBook(book._id)}>Delete</button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* ══════════════════════════════════════════ */}
      {/* TAB: Borrows                              */}
      {/* ══════════════════════════════════════════ */}
      {tab === "Borrows" && (
        <>
          <div style={styles.filterPills}>
            {["", "pending", "approved", "returned", "overdue"].map((s) => (
              <button
                key={s || "all"}
                style={styles.pill(borrowFilter === s, STATUS_COLOR[s])}
                onClick={() => setBorrowFilter(s)}
              >
                {s ? s.charAt(0).toUpperCase() + s.slice(1) : "All"}
              </button>
            ))}
          </div>
          <div style={styles.card}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  {["Member", "Book", "Borrowed", "Due", "Status", "Fine", "Actions"].map((h) => (
                    <th key={h} style={styles.th}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan={7} style={styles.emptyRow}>Loading...</td></tr>
                ) : borrows.length === 0 ? (
                  <tr><td colSpan={7} style={styles.emptyRow}>No records found.</td></tr>
                ) : borrows.map((b) => (
                  <tr
                    key={b._id}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "#fafafa")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                  >
                    <td style={styles.td}>
                      <strong style={{ fontSize: "13px" }}>{b.user?.fullName}</strong>
                      <br />
                      <span style={{ fontSize: "11px", color: "#aaa", fontFamily: "monospace" }}>{b.user?.memberId}</span>
                    </td>
                    <td style={styles.td}>
                      <strong style={{ fontSize: "13px" }}>{b.book?.title}</strong>
                      <br />
                      <span style={{ fontSize: "11px", color: "#aaa" }}>{b.book?.author}</span>
                    </td>
                    <td style={{ ...styles.td, fontSize: "12px", color: "#888" }}>{new Date(b.borrowedAt).toLocaleDateString()}</td>
                    <td style={{ ...styles.td, fontSize: "12px", color: "#888" }}>{new Date(b.dueDate).toLocaleDateString()}</td>
                    <td style={styles.td}>
                      <span style={styles.badge(STATUS_COLOR[b.status], STATUS_COLOR[b.status] + "22")}>
                        {b.status}
                      </span>
                    </td>
                    <td style={styles.td}>
                      {b.fine > 0
                        ? <span style={styles.badge("#E24B4A", "#fff5f5")}>₹{b.fine}</span>
                        : <span style={{ color: "#ccc" }}>—</span>
                      }
                    </td>
                    <td style={styles.td}>
                      <div style={{ display: "flex", gap: "0.4rem" }}>
                        {b.status === "pending" && (
                          <button style={styles.actionBtn("#1D9E75")} onClick={() => handleApproveBorrow(b._id)}>Approve</button>
                        )}
                        {b.status === "approved" && (
                          <button style={styles.actionBtn("#EF9F27")} onClick={() => handleReturnBorrow(b._id)}>Return</button>
                        )}
                        {(b.status === "returned" || b.status === "overdue") && (
                          <span style={{ color: "#ccc", fontSize: "12px" }}>Closed</span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* ══════════════════════════════════════════ */}
      {/* TAB: Users + Role Management              */}
      {/* ══════════════════════════════════════════ */}
      {tab === "Users" && (
        <>
          <div style={styles.toolRow}>
            <input
              style={styles.searchInput}
              type="text"
              placeholder="🔍 Search by name, email, ID..."
              value={userSearch}
              onChange={(e) => setUserSearch(e.target.value)}
            />
            <p style={{ fontSize: "13px", color: "#888", margin: 0 }}>
              {filteredUsers.length} user{filteredUsers.length !== 1 ? "s" : ""}
            </p>
          </div>

          <div style={styles.card}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  {["Member", "Email", "Phone", "Membership", "Role", "Joined"].map((h) => (
                    <th key={h} style={styles.th}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan={6} style={styles.emptyRow}>Loading...</td></tr>
                ) : filteredUsers.length === 0 ? (
                  <tr><td colSpan={6} style={styles.emptyRow}>No users found.</td></tr>
                ) : filteredUsers.map((u) => (
                  <tr
                    key={u._id}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "#fafafa")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                  >
                    <td style={styles.td}>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                        <div style={{
                          width: "36px", height: "36px", borderRadius: "50%",
                          background: "linear-gradient(135deg, #f5f3ff, #e0dbff)",
                          display: "flex", alignItems: "center", justifyContent: "center",
                          fontSize: "1rem", flexShrink: 0,
                        }}>
                          {u.avatar
                            ? <img src={u.avatar} alt="" style={{ width: "36px", height: "36px", borderRadius: "50%", objectFit: "cover" }} />
                            : "👤"
                          }
                        </div>
                        <div>
                          <strong style={{ fontSize: "13px", color: "#1a1a2e" }}>{u.fullName}</strong>
                          <br />
                          <span style={{ fontSize: "11px", color: "#aaa", fontFamily: "monospace" }}>{u.memberId}</span>
                        </div>
                      </div>
                    </td>
                    <td style={{ ...styles.td, color: "#888", fontSize: "12px" }}>{u.email}</td>
                    <td style={{ ...styles.td, fontSize: "12px" }}>{u.phone}</td>
                    <td style={styles.td}>
                      <span style={styles.badge("#378ADD", "#f0f6ff")}>{u.membershipType}</span>
                    </td>
                    <td style={styles.td}>
                      {user.role === "admin" && u._id !== user.id ? (
                        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                          <select
                            style={styles.roleSelect(u.role)}
                            value={u.role}
                            disabled={updatingRole === u._id}
                            onChange={(e) => handleRoleChange(u._id, e.target.value)}
                          >
                            <option value="member">Member</option>
                            <option value="librarian">Librarian</option>
                            <option value="admin">Admin</option>
                          </select>
                          {updatingRole === u._id && (
                            <span style={{ fontSize: "11px", color: "#aaa" }}>Saving...</span>
                          )}
                        </div>
                      ) : (
                        <span style={styles.badge(
                          ROLE_CONFIG[u.role]?.color,
                          ROLE_CONFIG[u.role]?.bg
                        )}>
                          {ROLE_CONFIG[u.role]?.label || u.role}
                        </span>
                      )}
                    </td>
                    <td style={{ ...styles.td, fontSize: "12px", color: "#aaa" }}>
                      {new Date(u.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
};

export default AdminPanel;