const API_URL = 'http://localhost:5000/api/notes';

async function parseApiError(res, fallback) {
  try {
    const data = await res.json();
    return data.message || fallback;
  } catch {
    return fallback;
  }
}

export async function getNotes() {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error(await parseApiError(res, 'Failed to fetch notes'));
  return res.json();
}

export async function createNote(title, content) {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, content }),
  });
  if (!res.ok) throw new Error(await parseApiError(res, 'Failed to create note'));
  return res.json();
}

export async function updateNote(id, updates) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updates),
  });
  if (!res.ok) throw new Error(await parseApiError(res, 'Failed to update note'));
  return res.json();
}

export async function deleteNote(id) {
  const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error(await parseApiError(res, 'Failed to delete note'));
  return res.json();
}
