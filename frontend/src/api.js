const BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(BASE + path, { headers: { 'Content-Type': 'application/json' }, ...options });
  } catch {
    throw new Error('Cannot reach the server. Check that the backend is running.');
  }
  const json = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(json.message || 'Request failed');
  return json.data;
}

export const api = {
  list: (filters) => request('/tasks?' + new URLSearchParams(filters)),
  stats: () => request('/tasks/stats'),
  get: (id) => request(`/tasks/${id}`),
  create: (task) => request('/tasks', { method: 'POST', body: JSON.stringify(task) }),
  update: (id, task) => request(`/tasks/${id}`, { method: 'PUT', body: JSON.stringify(task) }),
  remove: (id) => request(`/tasks/${id}`, { method: 'DELETE' }),
};
