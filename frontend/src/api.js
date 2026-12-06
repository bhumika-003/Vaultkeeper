const API = import.meta.env.VITE_API_URL || 'http://localhost:5001';
export async function api(path, { method = 'GET', body } = {}) {
  const token = sessionStorage.getItem('token');
  const res = await fetch(`${API}${path}`, { method, headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) }, body: body && JSON.stringify(body) });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && token) { sessionStorage.removeItem('token'); window.location.href = '/'; }
  if (!res.ok) throw new Error(data.message || `Request failed (${res.status})`);
  return data;
}
