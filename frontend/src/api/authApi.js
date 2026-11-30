export async function login(email, wachtwoord) {
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ email, wachtwoord }),
  });

  if (response.status === 401) {
    throw new Error('Onjuist e-mailadres of wachtwoord.');
  }
  if (!response.ok) {
    throw new Error('Inloggen mislukt.');
  }
  return response.json();
}

export async function register(email, wachtwoord) {
  const response = await fetch('/api/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ email, wachtwoord }),
  });

  if (!response.ok) {
    const data = await response.json().catch(() => null);
    const foutmelding = Array.isArray(data)
      ? data.map((e) => e.description).join(' ')
      : 'Registratie mislukt.';
    throw new Error(foutmelding);
  }
  return response.json();
}

export async function logout() {
  const response = await fetch('/api/auth/logout', {
    method: 'POST',
    credentials: 'include',
  });
  if (!response.ok) {
    throw new Error('Uitloggen mislukt.');
  }
}

export async function getCurrentUser(signal) {
  const response = await fetch('/api/auth/me', {
    credentials: 'include',
    signal,
  });

  if (response.status === 401) {
    return null; // Niet ingelogd
  }
  if (!response.ok) {
    throw new Error('Kan gebruikersstatus niet ophalen.');
  }
  return response.json();
}