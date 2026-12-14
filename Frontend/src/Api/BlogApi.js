const API_URL = '/Blog'

async function getErrorMessage(response) {
  const data = await response.json()

  if (data.errors) {
    return Object.values(data.errors).flat().join(' ')
  }

  return data.title || 'Er is iets fout gegaan.'
}

export async function getBlogs() {
  const response = await fetch(API_URL)

  if (!response.ok) {
    throw new Error('Blogposts ophalen is mislukt.')
  }

  return await response.json()
}


export async function getBlogById(id, signal) {
  const response = await fetch(`${API_URL}/${id}`, { signal })

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error('Deze blogpost bestaat niet.')
    }

    throw new Error('Blogpost ophalen is mislukt.')
  }

  return await response.json()
}


export async function createBlog(blog) {
  const response = await fetch(API_URL, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(blog),
  })

  if (response.status === 401) {
    throw new Error('Je moet ingelogd zijn om een blogpost toe te voegen.')
  }

  if (response.status === 403) {
    throw new Error('Je hebt geen Editor- of Admin-rol.')
  }

  if (!response.ok) {
  throw new Error(await getErrorMessage(response))
}

  return await response.json()
}

export async function updateBlog(id, blog) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(blog),
  })

  if (response.status === 401) {
    throw new Error('Je moet ingelogd zijn om een blogpost te wijzigen.')
  }

  if (response.status === 403) {
    throw new Error('Je hebt geen Editor- of Admin-rol.')
  }

  if (response.status === 404) {
    throw new Error('Deze blogpost bestaat niet.')
  }

  if (!response.ok) {
  throw new Error(await getErrorMessage(response))
}

  return await response.json()
}

export async function deleteBlog(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
    credentials: 'include',
  })

  if (response.status === 401) {
    throw new Error('Je moet ingelogd zijn om een blogpost te verwijderen.')
  }

  if (response.status === 403) {
    throw new Error('Je hebt geen Editor- of Admin-rol.')
  }

  if (response.status === 404) {
    throw new Error('Deze blogpost bestaat niet.')
  }

  if (!response.ok) {
    throw new Error('Blogpost verwijderen is mislukt.')
  }

  return true
}