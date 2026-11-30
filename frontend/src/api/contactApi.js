export async function sendContactMessage(bericht) {
  const response = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ bericht }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.bericht || 'Versturen van bericht mislukt.');
  }

  return response.json();
}

export async function getContactMessages(signal) {
  const response = await fetch('/api/contact', {
    credentials: 'include',
    signal,
  });

  if (response.status === 401 || response.status === 403) {
    throw new Error('Geen toegang: alleen voor beheerders.');
  }
  if (!response.ok) {
    throw new Error('Fout bij ophalen van contactberichten.');
  }

  return response.json();
}

export async function deleteContactMessage(id) {
  const response = await fetch(`/api/contact/${id}`, {
    method: 'DELETE',
    credentials: 'include',
  });

  if (!response.ok) {
    throw new Error('Verwijderen van bericht mislukt.');
  }
}