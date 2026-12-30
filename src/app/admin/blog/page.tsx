"use client";

import { useEffect, useState } from "react";
import { getBlogs, createBlog, updateBlog, deleteBlog } from "@/lib/api";
import { Plus, Trash2, Pencil, X, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";

// Estilos de inputs (reutilizados del estándar)
const baseInputStyle: any = {
  width: "100%",
  padding: "0.8rem",
  borderRadius: "12px",
  background: "var(--color-background)",
  border: "1px solid var(--color-field)",
  color: "white",
  fontSize: "0.9rem",
  outline: "none",
  colorScheme: "dark",
};

export default function AdminBlog() {
  const [blogs, setBlogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const router = useRouter();

  // Form state
  const [formData, setFormData] = useState({
    title: "",
    titleEs: "",
    slug: "",
    date: new Date().toISOString().split("T")[0],
    excerpt: "",
    excerptEs: "",
    tags: "",
    content: "",
    contentEs: "",
    imageUrl: "",
  });

  useEffect(() => {
    // Check auth
    if (typeof window !== "undefined" && !localStorage.getItem("auth_token")) {
      router.push("/admin");
      return;
    }

    loadBlogs();
  }, [router]);

  async function loadBlogs() {
    setLoading(true);
    try {
      const data = await getBlogs();
      setBlogs(data);
    } catch (error) {
      console.error("Error loading blogs:", error);
    } finally {
      setLoading(false);
    }
  }

  const handleDelete = async (id: string) => {
    if (confirm("¿Estás seguro de eliminar este post?")) {
      const success = await deleteBlog(id);
      if (success) loadBlogs();
    }
  };

  const handleEdit = (blog: any) => {
    setEditingId(blog.id || blog.slug);
    setFormData({
      title: blog.title,
      titleEs: blog.titleEs || blog.title,
      slug: blog.slug,
      date: blog.date?.split("T")[0] || new Date().toISOString().split("T")[0],
      excerpt: blog.excerpt,
      excerptEs: blog.excerptEs || blog.excerpt,
      tags: Array.isArray(blog.tags) ? blog.tags.join(", ") : blog.tags || "",
      content: blog.content,
      contentEs: blog.contentEs || blog.content,
      imageUrl: blog.imageUrl || "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const resetForm = () => {
    setEditingId(null);
    setFormData({
      title: "",
      titleEs: "",
      slug: "",
      date: new Date().toISOString().split("T")[0],
      excerpt: "",
      excerptEs: "",
      tags: "",
      content: "",
      contentEs: "",
      imageUrl: "",
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const payload = {
      ...formData,
      tags: formData.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      // Auto-generate slug if empty
      slug:
        formData.slug ||
        formData.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)+/g, ""),
    };

    let success = false;
    try {
      if (editingId) {
        success = await updateBlog(editingId, payload);
      } else {
        success = await createBlog(payload);
      }

      if (success) {
        resetForm();
        loadBlogs();
        // alert(editingId ? "Post actualizado" : "Post publicado");
      } else {
        alert("Error al guardar el post");
      }
    } catch (error) {
      console.error(error);
      alert("Error al guardar el post");
    } finally {
      setSubmitting(false);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const { uploadImage } = await import("@/lib/api");
      const url = await uploadImage(file);
      if (url) {
        setFormData((prev) => ({ ...prev, imageUrl: url }));
      }
    } catch (error) {
      console.error("Upload error:", error);
    }
  };

  if (loading && blogs.length === 0)
    return <div style={{ padding: "2rem", color: "white" }}>Cargando...</div>;

  return (
    <div
      style={{
        
        maxWidth: "1200px",
        margin: "0 auto",
        color: "white",
      }}
    >
      <h1 style={{ fontSize: "2rem", marginBottom: "2rem" }}>Gestionar Blog</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1.5fr",
          gap: "2rem",
        }}
        className="admin-grid"
      >
        {/* Formulario */}
        <div
          style={{
            background: "var(--color-surface)",
            padding: "1.5rem",
            borderRadius: "16px",
            height: "fit-content",
            position: "sticky",
            top: "2rem",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "1.5rem",
            }}
          >
            <h2 style={{ fontSize: "1.2rem", margin: 0 }}>
              {editingId ? "Editar Post" : "Escribir Nuevo Post"}
            </h2>
            {editingId && (
              <button
                onClick={resetForm}
                style={{
                  background: "none",
                  border: "none",
                  color: "white",
                  cursor: "pointer",
                }}
              >
                <X size={20} />
              </button>
            )}
          </div>
          <form
            onSubmit={handleSubmit}
            style={{ display: "grid", gap: "1rem" }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "1rem",
              }}
            >
              <input
                placeholder="Título (EN)"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                required
                maxLength={100}
                style={baseInputStyle}
              />
              <input
                placeholder="Título (ES)"
                value={formData.titleEs}
                onChange={(e) =>
                  setFormData({ ...formData, titleEs: e.target.value })
                }
                required
                maxLength={100}
                style={baseInputStyle}
              />
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "1rem",
              }}
            >
              <input
                placeholder="Slug (opcional)"
                value={formData.slug}
                onChange={(e) =>
                  setFormData({ ...formData, slug: e.target.value })
                }
                maxLength={100}
                style={baseInputStyle}
              />
              <input
                type="date"
                value={formData.date}
                onChange={(e) =>
                  setFormData({ ...formData, date: e.target.value })
                }
                required
                style={baseInputStyle}
              />
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr auto",
                gap: "1rem",
                alignItems: "end",
              }}
            >
              <input
                placeholder="URL de la imagen (Cabecera)"
                value={formData.imageUrl}
                onChange={(e) =>
                  setFormData({ ...formData, imageUrl: e.target.value })
                }
                style={baseInputStyle}
              />
              <div style={{ position: "relative" }}>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  style={{
                    position: "absolute",
                    opacity: 0,
                    width: "100%",
                    height: "100%",
                    cursor: "pointer",
                  }}
                />
                <button
                  type="button"
                  style={{
                    ...baseInputStyle,
                    width: "auto",
                    background: "var(--color-line)",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                  }}
                >
                  <Plus size={18} /> Subir
                </button>
              </div>
            </div>

            <input
              placeholder="Tags (separados por coma)"
              value={formData.tags}
              onChange={(e) =>
                setFormData({ ...formData, tags: e.target.value })
              }
              maxLength={100}
              style={baseInputStyle}
            />

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "1rem",
              }}
            >
              <textarea
                placeholder="Extracto (EN)"
                value={formData.excerpt}
                onChange={(e) =>
                  setFormData({ ...formData, excerpt: e.target.value })
                }
                required
                maxLength={300}
                style={{ ...baseInputStyle, minHeight: "80px" }}
              />
              <textarea
                placeholder="Extracto (ES)"
                value={formData.excerptEs}
                onChange={(e) =>
                  setFormData({ ...formData, excerptEs: e.target.value })
                }
                required
                maxLength={300}
                style={{ ...baseInputStyle, minHeight: "80px" }}
              />
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "1rem",
              }}
            >
              <textarea
                placeholder="Contenido (EN - Markdown)"
                value={formData.content}
                onChange={(e) =>
                  setFormData({ ...formData, content: e.target.value })
                }
                required
                maxLength={10000}
                style={{
                  ...baseInputStyle,
                  minHeight: "300px",
                  fontFamily: "monospace",
                }}
              />
              <textarea
                placeholder="Contenido (ES - Markdown)"
                value={formData.contentEs}
                onChange={(e) =>
                  setFormData({ ...formData, contentEs: e.target.value })
                }
                required
                maxLength={10000}
                style={{
                  ...baseInputStyle,
                  minHeight: "300px",
                  fontFamily: "monospace",
                }}
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              style={{
                background: editingId
                  ? "var(--color-primary)"
                  : "var(--color-primary)",
                color: "var(--color-background)",
                padding: "0.8rem",
                borderRadius: "8px",
                border: "none",
                fontWeight: "bold",
                cursor: submitting ? "not-allowed" : "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.5rem",
                marginTop: "0.5rem",
                opacity: submitting ? 0.7 : 1,
              }}
            >
              {submitting ? (
                <Loader2 className="animate-spin" size={20} />
              ) : editingId ? (
                <Pencil size={20} />
              ) : (
                <Plus size={20} />
              )}{" "}
              {submitting
                ? "Guardando..."
                : editingId
                ? "Actualizar Post"
                : "Publicar Post"}
            </button>
          </form>
        </div>

        {/* Lista */}
        <div>
          <h2 style={{ marginBottom: "1.5rem", fontSize: "1.2rem" }}>
            Posts Publicados
          </h2>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
          >
            {blogs.map((blog) => (
              <div
                key={blog.id || blog.slug}
                style={{
                  background: "var(--color-surface)",
                  padding: "1.5rem",
                  borderRadius: "12px",
                  border: `1px solid ${editingId === (blog.id || blog.slug) ? "var(--color-primary)" : "rgba(255,255,255,0.1)"}`,
                  position: "relative",
                }}
              >
                {blog.imageUrl && (
                  <div
                    style={{
                      width: "100%",
                      borderRadius: "8px",
                      overflow: "hidden",
                      marginBottom: "1rem",
                      background: "var(--color-background)",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      maxHeight: "160px",
                    }}
                  >
                    <img
                      src={blog.imageUrl}
                      alt={blog.title}
                      style={{
                        maxWidth: "100%",
                        maxHeight: "160px",
                        width: "auto",
                        height: "auto",
                        objectFit: "contain",
                      }}
                    />
                  </div>
                )}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    marginBottom: "0.5rem",
                  }}
                >
                  <div>
                    <h3
                      style={{
                        fontSize: "1.2rem",
                        color: "var(--color-primary)",
                        margin: 0,
                      }}
                    >
                      {blog.title}
                    </h3>
                    <span
                      style={{
                        fontSize: "0.8rem",
                        color: "var(--color-muted)",
                      }}
                    >
                      {blog.date} • {blog.slug}
                    </span>
                  </div>

                  <div style={{ display: "flex", gap: "0.5rem" }}>
                    <button
                      onClick={() => handleEdit(blog)}
                      style={{
                        background: "var(--color-line)",
                        color: "white",
                        border: "none",
                        padding: "0.5rem",
                        borderRadius: "8px",
                        cursor: "pointer",
                      }}
                    >
                      <Pencil size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(blog.id || blog.slug)}
                      style={{
                        background: "rgba(255,0,0,0.1)",
                        color: "#ffb4ab",
                        border: "none",
                        padding: "0.5rem",
                        borderRadius: "8px",
                        cursor: "pointer",
                      }}
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>

                <p
                  style={{
                    color: "var(--color-muted)",
                    fontSize: "0.9rem",
                    margin: "0.5rem 0",
                    lineHeight: "1.5",
                  }}
                >
                  {blog.excerpt}
                </p>

                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "0.5rem",
                    marginTop: "1rem",
                  }}
                >
                  {blog.tags &&
                    blog.tags.map((tag: string) => (
                      <span
                        key={tag}
                        style={{
                          fontSize: "0.75rem",
                          background: "var(--color-line)",
                          padding: "0.2rem 0.6rem",
                          borderRadius: "99px",
                        }}
                      >
                        #{tag}
                      </span>
                    ))}
                </div>
              </div>
            ))}
            {blogs.length === 0 && (
              <div
                style={{
                  textAlign: "center",
                  padding: "2rem",
                  color: "var(--color-muted)",
                }}
              >
                No hay posts publicados.
              </div>
            )}
          </div>
        </div>
      </div>
      <style jsx global>{`
        @media (max-width: 900px) {
          .admin-grid {
            grid-template-columns: 1fr !important;
          }
        }
        .animate-spin {
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
}
