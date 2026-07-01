import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/api";

const CATEGORIES = ["Fiction", "Non-Fiction", "Science", "Technology", "History", "Biography", "Children", "Reference", "Other"];

const BookForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [form, setForm] = useState({
    title: "",
    author: "",
    isbn: "",
    category: "",
    description: "",
    totalCopies: 1,
    publishedYear: "",
    publisher: "",
  });
  const [cover, setCover] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  // ── Load existing book data on edit ──
  useEffect(() => {
    if (isEdit) {
      api.get(`/books/${id}`).then((res) => {
        const b = res.data.book;
        setForm({
          title: b.title || "",
          author: b.author || "",
          isbn: b.isbn || "",
          category: b.category || "",
          description: b.description || "",
          totalCopies: b.totalCopies || 1,
          publishedYear: b.publishedYear || "",
          publisher: b.publisher || "",
        });
        if (b.cover) setPreview(b.cover);
      }).catch(() => navigate("/admin"));
    }
  }, [id]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleCoverChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setCover(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const formData = new FormData();
      Object.entries(form).forEach(([k, v]) => formData.append(k, v));
      if (cover) formData.append("cover", cover);

      if (isEdit) {
        await api.put(`/books/${id}`, formData, { headers: { "Content-Type": "multipart/form-data" } });
        alert("Book updated.");
      } else {
        await api.post("/books", formData, { headers: { "Content-Type": "multipart/form-data" } });
        alert("Book added.");
      }
      navigate("/admin");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to save book.");
    } finally {
      setLoading(false);
    }
  };

  // ── Styles ──
  const inputStyle = {
    width: "100%",
    padding: "0.65rem 0.9rem",
    borderRadius: "8px",
    border: "1px solid var(--border)",
    fontSize: "14px",
    background: "var(--surface-1)",
    color: "var(--text-primary)",
    boxSizing: "border-box",
  };

  const labelStyle = {
    display: "block",
    fontSize: "13px",
    fontWeight: 500,
    marginBottom: "0.35rem",
    color: "var(--text-secondary)",
  };

  const group = { marginBottom: "1.25rem" };

  return (
    <div style={{ padding: "2rem", maxWidth: "860px", margin: "0 auto" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "2rem" }}>
        <button
          onClick={() => navigate("/admin")}
          style={{ background: "none", border: "1px solid var(--border)", borderRadius: "8px", padding: "0.4rem 0.9rem", cursor: "pointer", fontSize: "13px" }}
        >
          ← Back
        </button>
        <h2 style={{ margin: 0 }}>{isEdit ? "Edit Book" : "Add New Book"}</h2>
      </div>

      <form onSubmit={handleSubmit}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "2rem" }}>

          {/* ── Left: Cover Upload ── */}
          <div>
            <label style={labelStyle}>Book Cover</label>
            <div
              onClick={() => document.getElementById("cover-input").click()}
              style={{
                width: "100%",
                aspectRatio: "2/3",
                borderRadius: "12px",
                border: "2px dashed var(--border)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                overflow: "hidden",
                background: "var(--surface-0)",
              }}
            >
              {preview ? (
                <img src={preview} alt="Cover preview" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              ) : (
                <>
                  <span style={{ fontSize: "3rem" }}>📚</span>
                  <p style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "0.5rem" }}>Click to upload cover</p>
                </>
              )}
            </div>
            <input id="cover-input" type="file" accept="image/*" onChange={handleCoverChange} style={{ display: "none" }} />
            {preview && (
              <button
                type="button"
                onClick={() => { setCover(null); setPreview(null); }}
                style={{ marginTop: "0.5rem", width: "100%", background: "none", border: "1px solid var(--border)", borderRadius: "8px", padding: "0.4rem", cursor: "pointer", fontSize: "12px", color: "var(--text-secondary)" }}
              >
                Remove cover
              </button>
            )}
          </div>

          {/* ── Right: Book Details ── */}
          <div>
            <div style={group}>
              <label style={labelStyle}>Title *</label>
              <input style={inputStyle} name="title" value={form.title} onChange={handleChange} required placeholder="Enter book title" />
            </div>

            <div style={group}>
              <label style={labelStyle}>Author *</label>
              <input style={inputStyle} name="author" value={form.author} onChange={handleChange} required placeholder="Enter author name" />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              <div style={group}>
                <label style={labelStyle}>ISBN</label>
                <input style={inputStyle} name="isbn" value={form.isbn} onChange={handleChange} placeholder="ISBN number" />
              </div>
              <div style={group}>
                <label style={labelStyle}>Category</label>
                <select style={inputStyle} name="category" value={form.category} onChange={handleChange}>
                  <option value="">Select category</option>
                  {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1rem" }}>
              <div style={group}>
                <label style={labelStyle}>Total copies</label>
                <input style={inputStyle} type="number" name="totalCopies" value={form.totalCopies} onChange={handleChange} min="1" />
              </div>
              <div style={group}>
                <label style={labelStyle}>Published year</label>
                <input style={inputStyle} type="number" name="publishedYear" value={form.publishedYear} onChange={handleChange} placeholder="e.g. 2023" />
              </div>
              <div style={group}>
                <label style={labelStyle}>Publisher</label>
                <input style={inputStyle} name="publisher" value={form.publisher} onChange={handleChange} placeholder="Publisher name" />
              </div>
            </div>

            <div style={group}>
              <label style={labelStyle}>Description</label>
              <textarea
                style={{ ...inputStyle, height: "100px", resize: "vertical" }}
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Enter a short description of the book"
              />
            </div>

            <div style={{ display: "flex", gap: "1rem", marginTop: "0.5rem" }}>
              <button
                type="submit"
                disabled={loading}
                style={{ flex: 1, padding: "0.75rem", borderRadius: "8px", border: "none", background: "#534AB7", color: "#fff", fontWeight: 500, fontSize: "14px", cursor: loading ? "not-allowed" : "pointer" }}
              >
                {loading ? "Saving..." : isEdit ? "Update Book" : "Add Book"}
              </button>
              <button
                type="button"
                onClick={() => navigate("/admin")}
                style={{ padding: "0.75rem 1.5rem", borderRadius: "8px", border: "1px solid var(--border)", background: "none", fontSize: "14px", cursor: "pointer" }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default BookForm;