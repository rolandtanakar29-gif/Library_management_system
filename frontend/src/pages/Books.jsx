import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

const Books = () => {
  const navigate = useNavigate();
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [category, setCategory] = useState("");
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const CATEGORIES = ["All", "Fiction", "Non-Fiction", "Science", "Technology", "History", "Biography", "Children", "Reference", "Other"];

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/books?search=${search}&category=${category === "All" ? "" : category}`);
      setBooks(res.data.books);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchBooks(); }, [search, category]);

  const handleBorrow = async (e, bookId) => {
    e.stopPropagation();
    try {
      await api.post("/borrows", { bookId });
      alert("Borrow request submitted!");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to borrow.");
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
    topRow: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "1.5rem",
    },
    title: {
      fontSize: "1.5rem",
      fontWeight: 700,
      color: "#1a1a2e",
      margin: 0,
      letterSpacing: "-0.02em",
    },
    subtitle: {
      fontSize: "13px",
      color: "#888",
      margin: "0.25rem 0 0",
    },
    addBtn: {
      background: "linear-gradient(135deg, #534AB7, #7B6FD4)",
      color: "#fff",
      border: "none",
      borderRadius: "10px",
      padding: "0.6rem 1.25rem",
      fontSize: "13px",
      fontWeight: 600,
      cursor: "pointer",
      letterSpacing: "0.01em",
    },
    searchRow: {
      display: "flex",
      gap: "0.75rem",
      marginBottom: "1.25rem",
      alignItems: "center",
    },
    searchWrapper: {
      flex: 1,
      position: "relative",
    },
    searchIcon: {
      position: "absolute",
      left: "0.9rem",
      top: "50%",
      transform: "translateY(-50%)",
      fontSize: "1rem",
      color: "#aaa",
      pointerEvents: "none",
    },
    searchInput: {
      width: "100%",
      padding: "0.7rem 1rem 0.7rem 2.5rem",
      borderRadius: "10px",
      border: "1.5px solid #eee",
      fontSize: "14px",
      background: "#fff",
      outline: "none",
      boxSizing: "border-box",
      boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
      transition: "border 0.2s",
    },
    categoryScroll: {
      display: "flex",
      gap: "0.5rem",
      overflowX: "auto",
      paddingBottom: "0.25rem",
      marginBottom: "1.5rem",
    },
    categoryBtn: (active) => ({
      padding: "0.4rem 1rem",
      borderRadius: "20px",
      border: active ? "none" : "1.5px solid #eee",
      background: active ? "linear-gradient(135deg, #534AB7, #7B6FD4)" : "#fff",
      color: active ? "#fff" : "#666",
      fontSize: "12px",
      fontWeight: 500,
      cursor: "pointer",
      whiteSpace: "nowrap",
      boxShadow: active ? "0 2px 8px rgba(83,74,183,0.25)" : "none",
      transition: "all 0.2s",
    }),
    statsRow: {
      display: "flex",
      gap: "0.5rem",
      marginBottom: "1.5rem",
      alignItems: "center",
    },
    statsText: {
      fontSize: "13px",
      color: "#888",
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
      gap: "1.25rem",
    },
    card: {
      background: "#fff",
      borderRadius: "14px",
      overflow: "hidden",
      boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
      transition: "transform 0.2s, box-shadow 0.2s",
      cursor: "pointer",
    },
    coverWrapper: {
      position: "relative",
      width: "100%",
      height: "200px",
      overflow: "hidden",
    },
    coverImg: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      transition: "transform 0.3s",
    },
    coverPlaceholder: {
      width: "100%",
      height: "100%",
      background: "linear-gradient(135deg, #f5f3ff, #e8e4ff)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "3.5rem",
    },
    availableBadge: (available) => ({
      position: "absolute",
      top: "0.6rem",
      right: "0.6rem",
      background: available ? "#1D9E75" : "#E24B4A",
      color: "#fff",
      fontSize: "10px",
      fontWeight: 600,
      padding: "2px 8px",
      borderRadius: "20px",
      letterSpacing: "0.03em",
    }),
    cardBody: {
      padding: "1rem",
    },
    bookTitle: {
      margin: "0 0 0.2rem",
      fontSize: "14px",
      fontWeight: 600,
      color: "#1a1a2e",
      lineHeight: 1.3,
      display: "-webkit-box",
      WebkitLineClamp: 2,
      WebkitBoxOrient: "vertical",
      overflow: "hidden",
    },
    bookAuthor: {
      fontSize: "12px",
      color: "#888",
      margin: "0 0 0.5rem",
    },
    categoryTag: {
      display: "inline-block",
      background: "#f5f3ff",
      color: "#534AB7",
      fontSize: "10px",
      fontWeight: 500,
      padding: "2px 8px",
      borderRadius: "20px",
      marginBottom: "0.75rem",
    },
    borrowBtn: (available) => ({
      width: "100%",
      padding: "0.55rem",
      borderRadius: "8px",
      border: "none",
      background: available
        ? "linear-gradient(135deg, #534AB7, #7B6FD4)"
        : "#f0f0f0",
      color: available ? "#fff" : "#aaa",
      fontSize: "12px",
      fontWeight: 600,
      cursor: available ? "pointer" : "not-allowed",
      letterSpacing: "0.01em",
      transition: "opacity 0.2s",
    }),
    emptyState: {
      textAlign: "center",
      padding: "4rem 2rem",
      color: "#aaa",
    },
    emptyIcon: { fontSize: "3rem", marginBottom: "1rem" },
    emptyText: { fontSize: "14px" },
    loadingGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
      gap: "1.25rem",
    },
    skeletonCard: {
      background: "#fff",
      borderRadius: "14px",
      overflow: "hidden",
      boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
    },
    skeletonCover: {
      width: "100%",
      height: "200px",
      background: "linear-gradient(90deg, #f0f0f0 25%, #e8e8e8 50%, #f0f0f0 75%)",
      backgroundSize: "200% 100%",
    },
    skeletonBody: { padding: "1rem" },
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
          <h2 style={styles.title}>📚 Books</h2>
          <p style={styles.subtitle}>Browse and borrow from our collection</p>
        </div>
        {(user.role === "admin" || user.role === "librarian") && (
          <button style={styles.addBtn} onClick={() => navigate("/books/add")}>
            + Add Book
          </button>
        )}
      </div>

      {/* ── Search ── */}
      <div style={styles.searchRow}>
        <div style={styles.searchWrapper}>
          <span style={styles.searchIcon}>🔍</span>
          <input
            style={styles.searchInput}
            type="text"
            placeholder="Search by title, author, ISBN..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onFocus={(e) => (e.target.style.border = "1.5px solid #534AB7")}
            onBlur={(e) => (e.target.style.border = "1.5px solid #eee")}
          />
        </div>
      </div>

      {/* ── Category Filter ── */}
      <div style={styles.categoryScroll}>
        {CATEGORIES.map((c) => (
          <button
            key={c}
            style={styles.categoryBtn(category === c || (c === "All" && category === ""))}
            onClick={() => setCategory(c === "All" ? "" : c)}
          >
            {c}
          </button>
        ))}
      </div>

      {/* ── Stats ── */}
      {!loading && (
        <div style={styles.statsRow}>
          <p style={styles.statsText}>
            Showing <strong>{books.length}</strong> book{books.length !== 1 ? "s" : ""}
            {search && <> for "<strong>{search}</strong>"</>}
            {category && <> in <strong>{category}</strong></>}
          </p>
        </div>
      )}

      {/* ── Loading Skeletons ── */}
      {loading ? (
        <div style={styles.loadingGrid}>
          {[...Array(8)].map((_, i) => (
            <div key={i} style={styles.skeletonCard}>
              <div style={styles.skeletonCover} />
              <div style={styles.skeletonBody}>
                <div style={styles.skeletonLine("80%")} />
                <div style={styles.skeletonLine("55%")} />
                <div style={styles.skeletonLine("40%")} />
              </div>
            </div>
          ))}
        </div>

      ) : books.length === 0 ? (

        /* ── Empty State ── */
        <div style={styles.emptyState}>
          <div style={styles.emptyIcon}>📭</div>
          <p style={styles.emptyText}>No books found{search ? ` for "${search}"` : ""}.</p>
        </div>

      ) : (

        /* ── Book Grid ── */
        <div style={styles.grid}>
          {books.map((book) => (
            <div
              key={book._id}
              style={styles.card}
              onClick={() => navigate(`/books/${book._id}`)}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.10)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 2px 12px rgba(0,0,0,0.06)";
              }}
            >
              {/* Cover */}
              <div style={styles.coverWrapper}>
                {book.cover ? (
                  <img src={book.cover} alt={book.title} style={styles.coverImg} />
                ) : (
                  <div style={styles.coverPlaceholder}>📖</div>
                )}
                <span style={styles.availableBadge(book.availableCopies > 0)}>
                  {book.availableCopies > 0 ? `${book.availableCopies} left` : "Unavailable"}
                </span>
              </div>

              {/* Body */}
              <div style={styles.cardBody}>
                <h4 style={styles.bookTitle}>{book.title}</h4>
                <p style={styles.bookAuthor}>by {book.author}</p>
                {book.category && (
                  <span style={styles.categoryTag}>{book.category}</span>
                )}
                <button
                  style={styles.borrowBtn(book.availableCopies > 0)}
                  disabled={book.availableCopies < 1}
                  onClick={(e) => handleBorrow(e, book._id)}
                >
                  {book.availableCopies > 0 ? "Borrow →" : "Unavailable"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Books;