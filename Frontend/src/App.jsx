import { useEffect, useState } from 'react'
import { Routes, Route, Link, NavLink, useParams } from 'react-router-dom'
import { getProjects } from './Api/ProjectApi'
import { getProjectById } from './Api/ProjectApi'
import { getBlogs } from './Api/BlogApi'
import { getBlogById } from './Api/BlogApi'
import Register from './pages/Register'
import Login from './pages/Login'
import { useAuth } from './Api/auth/AuthContext'
import ManageProjects from './pages/ManageProjects'
import ManageBlogs from './pages/ManageBlogs'

function Home() {
  return <h1>Welkom op mijn portfolio</h1>
}

function Projects() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadProjects() {
      try {
        const data = await getProjects()
        setProjects(data)
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    loadProjects()
  }, [])

  if (loading) return <p>Projecten laden...</p>
  if (error) return <p>Fout: {error}</p>
  if (projects.length === 0) return <p>Er zijn nog geen projecten.</p>

  return (
    <div>
      <h1>Mijn projecten</h1>

      {projects.map((project) => (
        <article key={project.id}>
          <h2>
            <Link to={`/projects/${project.id}`}>
              {project.title}
            </Link>
          </h2>
          <p>{project.description}</p>
        </article>
      ))}
    </div>
  )
}


function ProjectDetail() {
  const { id } = useParams()
  const [project, setProject] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function loadProject() {
      setLoading(true)
      setError('')
      setProject(null)

      try {
        const data = await getProjectById(id, controller.signal)
        setProject(data)
      } catch (error) {
        if (error.name !== 'AbortError') {
          setError(error.message)
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadProject()

    return () => controller.abort()
  }, [id])

  if (loading) return <p>Project laden...</p>
  if (error) return <p>Fout: {error}</p>
  if (!project) return <p>Project niet gevonden.</p>

  return (
    <article>
      <h1>{project.title}</h1>
      <p>{project.description}</p>
      <Link to="/projects">Terug naar projecten</Link>
    </article>
  )
}



function Blogs() {
  const [blogs, setBlogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadBlogs() {
      try {
        const data = await getBlogs()
        setBlogs(data)
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    loadBlogs()
  }, [])

  if (loading) return <p>Blogposts laden...</p>
  if (error) return <p>Fout: {error}</p>
  if (blogs.length === 0) return <p>Er zijn nog geen blogposts.</p>

  return (
    <div>
      <h1>Mijn blogposts</h1>

      {blogs.map((blog) => (
        <article key={blog.id}>
          <h2>
            <Link to={`/blogs/${blog.id}`}>
            {blog.title}
            </Link>
          </h2>
          <p>{blog.content}</p>
        </article>
      ))}
    </div>
  )
}



function BlogDetail() {
  const { id } = useParams()
  const [blog, setBlog] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function loadBlog() {
      setLoading(true)
      setError('')
      setBlog(null)

      try {
        const data = await getBlogById(id, controller.signal)
        setBlog(data)
      } catch (error) {
        if (error.name !== 'AbortError') {
          setError(error.message)
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadBlog()

    return () => controller.abort()
  }, [id])

  if (loading) return <p>Blogpost laden...</p>
  if (error) return <p>Fout: {error}</p>
  if (!blog) return <p>Blogpost niet gevonden.</p>

  return (
    <article>
      <h1>{blog.title}</h1>
      <p>{blog.content}</p>
      <Link to="/blogs">Terug naar blogposts</Link>
    </article>
  )
}

function NotFound() {
  return <h1>Pagina niet gevonden</h1>
}

function App() {
  const { user, loading, logout } = useAuth()
  const roles = user?.roles || []

  const isEditor = roles.includes('Editor')
  const isAdmin = roles.includes('Admin')

  const canEdit = isEditor || isAdmin
  return (
    <>
      

<header className="site-header">
  <Link to="/" className="site-logo">
    Mijn<span>Portfolio.</span>
  </Link>

  <nav className="main-nav" aria-label="Hoofdnavigatie">
    <NavLink to="/" end>Home</NavLink>
    <NavLink to="/projects">Projecten</NavLink>
    <NavLink to="/blogs">Blogs</NavLink>

    {canEdit && (
      <>
        <NavLink to="/manage/projects">Projecten beheren</NavLink>
        <NavLink to="/manage/blogs">Blogs beheren</NavLink>
      </>
    )}
  </nav>

  <div className="user-nav">
    {loading ? (
      <span>Gebruiker laden...</span>
    ) : user ? (
      <>
        <span className="user-info">
          {user.userName}
          <span className="user-role">{roles.join(', ')}</span>
        </span>

        <button
          className="logout-button"
          onClick={async () => {
            try {
              await logout()
            } catch (error) {
              alert(error.message)
            }
          }}
        >
          Uitloggen
        </button>
      </>
    ) : (
      <>
        <Link to="/login" className="login-link">Inloggen</Link>
        <Link to="/register" className="register-button">
          Registreren
        </Link>
      </>
    )}
  </div>
</header>



      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:id" element={<ProjectDetail />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/blogs/:id" element={<BlogDetail />} />
        <Route path="*" element={<NotFound />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/manage/projects" element={canEdit ? <ManageProjects /> : <NotFound />} />
        <Route path="/manage/blogs" element={canEdit ? <ManageBlogs /> : <NotFound />} />
      </Routes>
    </>
  )
}

export default App
