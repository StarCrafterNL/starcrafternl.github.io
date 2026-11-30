// frontend/src/api/projectsApi.js
export async function getProjects(signal) {
  const response = await fetch('/api/projects', {
    credentials: 'include', // Stuurt straks automatisch je Identity-cookies mee
    signal,
  });

  if (!response.ok) {
    throw new Error(`Fout bij ophalen van projecten (status: ${response.status})`);
  }

  return response.json();
}

export async function getProjectById(id, signal) {
  const response = await fetch(`/api/projects/${id}`, {
    credentials: 'include',
    signal,
  });

  if (response.status === 404) {
    throw new Error('NOT_FOUND');
  }

  if (!response.ok) {
    throw new Error(`Fout bij ophalen van project (status: ${response.status})`);
  }

  return response.json();
}


export async function createProject(projectData) {
  const response = await fetch('/api/projects', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(projectData),
  });
  if (response.status === 401 || response.status === 403) {
    throw new Error('Je hebt geen rechten om projecten toe te voegen.');
  }
  if (!response.ok) throw new Error(`Aanmaken mislukt (status: ${response.status})`);
  return response.json();
}

export async function updateProject(id, projectData) {
  const response = await fetch(`/api/projects/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(projectData),
  });
  if (response.status === 401 || response.status === 403) {
    throw new Error('Je hebt geen rechten om dit project te bewerken.');
  }
  if (!response.ok) throw new Error(`Bijwerken mislukt (status: ${response.status})`);
}

export async function deleteProject(id) {
  const response = await fetch(`/api/projects/${id}`, {
    method: 'DELETE',
    credentials: 'include',
  });
  if (response.status === 401 || response.status === 403) {
    throw new Error('Je hebt geen rechten om dit project te verwijderen.');
  }
  if (!response.ok) throw new Error(`Verwijderen mislukt (status: ${response.status})`);
}