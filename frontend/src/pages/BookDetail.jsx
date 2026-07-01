import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/api";

const BookDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [borrowing, setBorrowing] = useState(false);

  useEffect(() => {
    api.get(`/books/${id}`)
      .then((res) => setBook(res.data.book))
      .catch(() => navigate("/books"))
      .finally(() => setLoading(false));
  }, [id]);

  const handleBorrow = async () => {
    try {
      setBorrowing(true);
      await api.post("/borrows", { bookId: id });
      alert("Borrow request submitted! Wait for librarian approval.");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to borrow.");
    } finally {
      setBorrowing(false);
    }
  };

  // ── Styles ──
  const card = {
    background: "var(--surface-1)",
    border: "1px solid var(--border)",
    borderRadius: "12px",
    padding: "1.5rem",
  };

  const badge = (color) => ({
    background: color + "22",
    color,
    padding: "3px 12px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: 500,
    display: "inline-block",
  });

  if (loading) {
    return (
      <div style={{ padding: "2rem", color: "var(--text-secondary)" }}>
        Loading book details...
      </div>
    );
  }

  if (!book) return null;

  const isAvailable = book.availableCopies > 0;
  const isAdminOrLibrarian = user.role === "admin" || user.role === "librarian";

  return (
    <div style={{ padding: "2rem", maxWidth: "900px", margin: "0 auto" }}>

      {/* ── Back button ── */}
      <button
        onClick={() => navigate(-1)}
        style={{
          background: "none",
          border: "1px solid var(--border)",
          borderRadius: "8px",
          padding: "0.4rem 0.9rem",
          cursor: "pointer",
          fontSize: "13px",
          marginBottom: "1.5rem",
        }}
      >
        ← Back
      </button>

      <div style={{ display: "grid", gridTemplateColumns: "260px 1fr", gap: "2rem" }}>

        {/* ── Left: Cover ── */}
        <div>
          {book.cover ? (
            <img
              src={book.cover}
              alt={book.title}
              style={{
                width: "100%",
                aspectRatio: "2/3",
                objectFit: "cover",
                borderRadius: "12px",
                border: "1px solid var(--border)",
              }}
            />
          ) : (
            <div
              style={{
                width: "100%",
                aspectRatio: "2/3",
                background: "var(--surface-0)",
                borderRadius: "12px",
                border: "1px solid var(--border)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "5rem",
              }}
            >
              📖
            </div>
          )}

          {/* ── Availability ── */}
          <div style={{ ...card, marginTop: "1rem", textAlign: "center" }}>
            <p style={{ margin: "0 0 0.5rem", fontSize: "12px", color: "var(--text-secondary)" }}>
              Availability
            </p>
            <span style={badge(isAvailable ? "#1D9E75" : "#E24B4A")}>
              {isAvailable ? `${book.availableCopies} of ${book.totalCopies} available` : "Unavailable"}
            </span>
          </div>

          {/* ── Actions ── */}
          <div style={{ marginTop: "1rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            <button
              onClick={handleBorrow}
              disabled={!isAvailable || borrowing}
              style={{
                width: "100%",
                padding: "0.75rem",
                borderRadius: "8px",
                border: "none",
                background: isAvailable ? "#534AB7" : "#ccc",
                color: "#fff",
                fontWeight: 500,
                fontSize: "14px",
                cursor: isAvailable && !borrowing ? "pointer" : "not-allowed",
              }}
            >
              {borrowing ? "Submitting..." : "Borrow this Book"}
            </button>

            {isAdminOrLibrarian && (
              <button
                onClick={() => navigate(`/books/edit/${book._id}`)}
                style={{
                  width: "100%",
                  padding: "0.75rem",
                  borderRadius: "8px",
                  border: "1px solid var(--border)",
                  background: "none",
                  fontWeight: 500,
                  fontSize: "14px",
                  cursor: "pointer",
                }}
              >
                ✏️ Edit Book
              </button>
            )}
          </div>
        </div>

        {/* ── Right: Details ── */}
        <div>
          {/* Title + Author */}
          <h1 style={{ margin: "0 0 0.25rem", fontSize: "1.75rem" }}>{book.title}</h1>
          <p style={{ margin: "0 0 1rem", color: "var(--text-secondary)", fontSize: "15px" }}>
            by <strong>{book.author}</strong>
          </p>

          {/* Badges */}
          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "1.5rem" }}>
            {book.category && <span style={badge("#534AB7")}>{book.category}</span>}
            {book.publishedYear && <span style={badge("#378ADD")}>{book.publishedYear}</span>}
            {book.membershipType && <span style={badge("#EF9F27")}>{book.membershipType}</span>}
          </div>

          {/* Description */}
          {book.description && (
            <div style={{ ...card, marginBottom: "1.5rem" }}>
              <h4 style={{ margin: "0 0 0.75rem", fontSize: "14px", color: "var(--text-secondary)" }}>
                DESCRIPTION
              </h4>
              <p style={{ margin: 0, fontSize: "14px", lineHeight: 1.7 }}>{book.description}</p>
            </div>
          )}

          {/* Book Info Grid */}
          <div style={{ ...card }}>
            <h4 style={{ margin: "0 0 1rem", fontSize: "14px", color: "var(--text-secondary)" }}>
              BOOK DETAILS
            </h4>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem 1.5rem" }}>
              {[
                { label: "ISBN", value: book.isbn || "—" },
                { label: "Publisher", value: book.publisher || "—" },
                { label: "Published Year", value: book.publishedYear || "—" },
                { label: "Total Copies", value: book.totalCopies },
                { label: "Available Copies", value: book.availableCopies },
                { label: "Added By", value: book.addedBy?.fullName || "—" },
                { label: "Added On", value: new Date(book.createdAt).toLocaleDateString() },
              ].map((item) => (
                <div key={item.label}>
                  <p style={{ margin: "0 0 0.1rem", fontSize: "11px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                    {item.label}
                  </p>
                  <p style={{ margin: 0, fontSize: "14px", fontWeight: 500 }}>{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetail;