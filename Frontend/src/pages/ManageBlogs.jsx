import { useEffect, useState } from "react";

import {
  getBlogs,
  createBlog,
  updateBlog,
  deleteBlog,
} from "../Api/BlogApi";

function ManageBlogs() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [date, setDate] = useState("");

  const [editingId, setEditingId] = useState(null);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function refreshBlogs() {
    const data = await getBlogs();
    setBlogs(data);
  }

  useEffect(() => {
    async function loadBlogs() {
      try {
        await refreshBlogs();
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    loadBlogs();
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();

    setMessage("");
    setError("");

    const newBlog = {
      title,
      content,
      date,
    };

    try {
      await createBlog(newBlog);

      setMessage("Blogpost succesvol toegevoegd!");

      setTitle("");
      setContent("");
      setDate("");

      await refreshBlogs();
    } catch (error) {
      setError(error.message);
    }
  }

  function startEditing(blog) {
    setEditingId(blog.id);
    setTitle(blog.title);
    setContent(blog.content);
    setDate(blog.date.slice(0, 10));
  }

  async function handleUpdate(event) {
    event.preventDefault();

    setMessage("");
    setError("");

    const updatedBlog = {
      id: editingId,
      title,
      content,
      date,
    };

    try {
      await updateBlog(editingId, updatedBlog);

      setMessage("Blogpost succesvol gewijzigd!");

      setEditingId(null);
      setTitle("");
      setContent("");
      setDate("");

      await refreshBlogs();
    } catch (error) {
      setError(error.message);
    }
  }

  async function handleDelete(id) {
    const confirmed = window.confirm(
      "Weet je zeker dat je deze blogpost wilt verwijderen?",
    );

    if (!confirmed) return;

    setMessage("");
    setError("");

    try {
      await deleteBlog(id);

      setMessage("Blogpost succesvol verwijderd!");

      if (editingId === id) {
        setEditingId(null);
        setTitle("");
        setContent("");
        setDate("");
      }

      await refreshBlogs();
    } catch (error) {
      setError(error.message);
    }
  }

  
  return (
    <main className="manage-page">
      <div className="manage-heading">
        <span className="hero-label">BEHEEROMGEVING</span>
        <h1>Blogposts beheren</h1>
        <p>Schrijf nieuwe blogs en beheer je bestaande berichten.</p>
      </div>

      <section className="manage-panel">
        <h2>
          {editingId === null
            ? "Nieuwe blogpost toevoegen"
            : "Blogpost wijzigen"}
        </h2>

        <form
          className="manage-form"
          onSubmit={editingId === null ? handleSubmit : handleUpdate}
        >
          <div className="form-field">
            <label htmlFor="title">Titel</label>
            <input
              id="title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Geef je blogpost een titel..."
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="content">Inhoud</label>
            <textarea
              id="content"
              value={content}
              onChange={(event) => setContent(event.target.value)}
              placeholder="Schrijf hier je blogpost..."
              rows={8}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="date">Datum</label>
            <input
              id="date"
              type="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
              required
            />
          </div>

          <div className="form-actions">
            <button className="primary-button" type="submit">
              {editingId === null
                ? "Blogpost toevoegen"
                : "Wijzigingen opslaan"}
            </button>

            {editingId !== null && (
              <button
                className="secondary-button"
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setTitle("");
                  setContent("");
                  setDate("");
                }}
              >
                Annuleren
              </button>
            )}
          </div>
        </form>
      </section>

      {message && (
        <p className="feedback-message" role="status">{message}</p>
      )}

      {error && (
        <p className="feedback-error" role="alert">{error}</p>
      )}

      <section className="existing-projects">
        <div className="section-heading">
          <h2>Bestaande blogposts</h2>
          <span>{blogs.length} blogposts</span>
        </div>

        {loading && <p>Blogposts laden...</p>}

        {!loading && blogs.length === 0 && (
          <p className="empty-message">Er zijn nog geen blogposts.</p>
        )}

        <div className="manage-card-grid">
          {blogs.map((blog) => (
            <article className="manage-card blog-card" key={blog.id}>
              <span className="card-category">BLOGPOST</span>

              <h3>{blog.title}</h3>

              <p className="blog-preview">{blog.content}</p>

              <p className="card-date">
                Datum: {blog.date?.slice(0, 10)}
              </p>

              <div className="card-actions">
                <button
                  className="edit-button"
                  type="button"
                  onClick={() => startEditing(blog)}
                >
                  Wijzigen
                </button>

                <button
                  className="delete-button"
                  type="button"
                  onClick={() => handleDelete(blog.id)}
                >
                  Verwijderen
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default ManageBlogs;