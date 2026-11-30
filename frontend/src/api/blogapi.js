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
}