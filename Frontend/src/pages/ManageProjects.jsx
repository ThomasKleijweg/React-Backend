import {
  getProjects,
  createProject,
  updateProject,
  deleteProject,
} from "../Api/ProjectApi";
import { useEffect, useState } from "react";

function ManageProjects() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [gitHubUrl, setGitHubUrl] = useState("");
  const [date, setDate] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    async function loadProjects() {
      try {
        const data = await getProjects();
        setProjects(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    loadProjects();
  }, []);

  async function refreshProjects() {
    const data = await getProjects();
    setProjects(data);
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setMessage("");
    setError("");

    const newProject = {
      title,
      description,
      category,
      gitHubUrl,
      date,
    };

    try {
      await createProject(newProject);

      setMessage("Project is succesvol toegevoegd!");

      setTitle("");
      setDescription("");
      setCategory("");
      setGitHubUrl("");
      setDate("");
      await refreshProjects();
    } catch (error) {
      setError(error.message);
    }
  }

  function startEditing(project) {
    setEditingId(project.id);
    setTitle(project.title);
    setDescription(project.description);
    setCategory(project.category);
    setGitHubUrl(project.gitHubUrl || "");
    setDate(project.date.slice(0, 10));
  }

  async function handleUpdate(event) {
    event.preventDefault();

    setMessage("");
    setError("");

    const updatedProject = {
      id: editingId,
      title,
      description,
      category,
      gitHubUrl,
      date,
    };

    try {
      await updateProject(editingId, updatedProject);

      setMessage("Project is succesvol gewijzigd!");
      setEditingId(null);

      setTitle("");
      setDescription("");
      setCategory("");
      setGitHubUrl("");
      setDate("");

      await refreshProjects();
    } catch (error) {
      setError(error.message);
    }
  }

  async function handleDelete(id) {
    const confirmed = window.confirm(
      "Weet je zeker dat je dit project wilt verwijderen?",
    );

    if (!confirmed) {
      return;
    }

    setMessage("");
    setError("");

    try {
      await deleteProject(id);

      setMessage("Project is succesvol verwijderd!");

      if (editingId === id) {
        setEditingId(null);
        setTitle("");
        setDescription("");
        setCategory("");
        setGitHubUrl("");
        setDate("");
      }

      await refreshProjects();
    } catch (error) {
      setError(error.message);
    }
  }

 
  return (
    <main className="manage-page">
      <div className="manage-heading">
        <span className="hero-label">BEHEEROMGEVING</span>
        <h1>Projecten beheren</h1>
        <p>Voeg projecten toe, pas ze aan of verwijder ze.</p>
      </div>

      <section className="manage-panel">
        <h2>
          {editingId === null ? "Nieuw project toevoegen" : "Project wijzigen"}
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
              placeholder="Bijvoorbeeld: Mijn portfolio"
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="description">Beschrijving</label>
            <textarea
              id="description"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Beschrijf wat je hebt gemaakt..."
              rows={4}
              required
            />
          </div>

          <div className="form-grid">
            <div className="form-field">
              <label htmlFor="category">Categorie</label>
              <input
                id="category"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                placeholder="Bijvoorbeeld: Webdevelopment"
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
          </div>

          <div className="form-field">
            <label htmlFor="gitHubUrl">GitHub URL (optioneel)</label>
            <input
              id="gitHubUrl"
              type="url"
              value={gitHubUrl}
              onChange={(event) => setGitHubUrl(event.target.value)}
              placeholder="https://github.com/..."
            />
          </div>

          <div className="form-actions">
            <button className="primary-button" type="submit">
              {editingId === null ? "Project toevoegen" : "Wijzigingen opslaan"}
            </button>

            {editingId !== null && (
              <button
                className="secondary-button"
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setTitle("");
                  setDescription("");
                  setCategory("");
                  setGitHubUrl("");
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
          <h2>Bestaande projecten</h2>
          <span>{projects.length} projecten</span>
        </div>

        {loading && <p>Projecten laden...</p>}

        {!loading && projects.length === 0 && (
          <p className="empty-message">Er zijn nog geen projecten.</p>
        )}

        <div className="manage-card-grid">
          {projects.map((project) => (
            <article className="manage-card" key={project.id}>
              <span className="card-category">{project.category}</span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <p className="card-date">
                Datum: {project.date?.slice(0, 10)}
              </p>

              {project.gitHubUrl && (
                <a href={project.gitHubUrl} target="_blank" rel="noreferrer">
                  Bekijk op GitHub
                </a>
              )}

              <div className="card-actions">
                <button
                  className="edit-button"
                  type="button"
                  onClick={() => startEditing(project)}
                >
                  Wijzigen
                </button>

                <button
                  className="delete-button"
                  type="button"
                  onClick={() => handleDelete(project.id)}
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
export default ManageProjects;
