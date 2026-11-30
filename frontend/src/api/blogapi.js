export async function getBlogPosts(signal) {
  const response = await fetch('/api/blogposts', {
    credentials: 'include',
    signal,
  });

  if (!response.ok) {
    throw new Error(`Fout bij ophalen van blogposts (status: ${response.status})`);
  }

  return response.json();
}

export async function getBlogPostById(id, signal) {
  const response = await fetch(`/api/blogposts/${id}`, {
    credentials: 'include',
    signal,
  });

  if (response.status === 404) {
    throw new Error('NOT_FOUND');
  }

  if (!response.ok) {
    throw new Error(`Fout bij ophalen van blogpost (status: ${response.status})`);
  }

  return response.json();
}export async function createBlogPost(postData) {
  const response = await fetch('/api/blogposts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(postData),
  });
  if (response.status === 401 || response.status === 403) {
    throw new Error('Je hebt geen rechten om blogposts toe te voegen.');
  }
  if (!response.ok) throw new Error(`Aanmaken mislukt (status: ${response.status})`);
  return response.json();
}

export async function updateBlogPost(id, postData) {
  const response = await fetch(`/api/blogposts/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(postData),
  });
  if (response.status === 401 || response.status === 403) {
    throw new Error('Je hebt geen rechten om deze blogpost te bewerken.');
  }
  if (!response.ok) throw new Error(`Bijwerken mislukt (status: ${response.status})`);
}

export async function deleteBlogPost(id) {
  const response = await fetch(`/api/blogposts/${id}`, {
    method: 'DELETE',
    credentials: 'include',
  });
  if (response.status === 401 || response.status === 403) {
    throw new Error('Je hebt geen rechten om deze blogpost te verwijderen.');
  }
  if (!response.ok) throw new Error(`Verwijderen mislukt (status: ${response.status})`);
}