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