const API_URL = '/Project'

async function getErrorMessage(response) {
  const data = await response.json()

  if (data.errors) {
    return Object.values(data.errors).flat().join(' ')
  }

  return data.title || 'Er is iets fout gegaan.'
}


export async function getProjects() {
  const response = await fetch(API_URL)

  if (!response.ok) {
  throw new Error("Er is iets fout gegaan.")
}

  return await response.json()
}


export async function getProjectById(id, signal) {
  const response = await fetch(`${API_URL}/${id}`, { signal })

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error('Dit project bestaat niet.')
    }

    if (!response.ok) {
  throw new Error( "Er is iets fout gegaan.")
}
  }

  return await response.json()
}

export async function createProject(project) {
  const response = await fetch(API_URL, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(project),
  })

  if (response.status === 401) {
    throw new Error('Je moet ingelogd zijn om een project toe te voegen.')
  }

  if (response.status === 403) {
    throw new Error('Je hebt geen Editor- of Admin-rol.')
  }

  if (!response.ok) {
  throw new Error(await getErrorMessage(response))
}

  return await response.json()
}

export async function updateProject(id, project) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(project),
  })

  if (response.status === 401) {
    throw new Error('Je moet ingelogd zijn om een project te wijzigen.')
  }

  if (response.status === 403) {
    throw new Error('Je hebt geen Editor- of Admin-rol.')
  }

  if (response.status === 404) {
    throw new Error('Dit project bestaat niet.')
  }

  if (!response.ok) {
  throw new Error(await getErrorMessage(response))
}

  return await response.json()
}

export async function deleteProject(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
    credentials: 'include',
  })

  if (response.status === 401) {
    throw new Error('Je moet ingelogd zijn om een project te verwijderen.')
  }

  if (response.status === 403) {
    throw new Error('Je hebt geen Editor- of Admin-rol.')
  }

  if (response.status === 404) {
    throw new Error('Dit project bestaat niet.')
  }

  if (!response.ok) {
    throw new Error('Project verwijderen is mislukt.')
  }

  // DELETE geeft bij succes 204 No Content terug.
  return true
}

