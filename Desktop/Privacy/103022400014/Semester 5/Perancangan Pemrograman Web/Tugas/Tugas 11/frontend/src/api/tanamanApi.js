import { buildTanamanQuery } from '../utils/tanaman.js';

const rawApiUrl =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.DEV ? 'http://localhost:3000' : '');
const API_BASE = rawApiUrl.replace(/\/$/, '');

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  });

  if (!res.ok) {
    let message = `Request gagal (${res.status})`;
    try {
      const data = await res.json();
      if (data?.message) {
        message = Array.isArray(data.message)
          ? data.message.join(', ')
          : data.message;
      }
    } catch {
      // keep default error message
    }
    throw new Error(message);
  }

  return res.json();
}

export function fetchTanaman(filter = {}) {
  return request(`/tanaman${buildTanamanQuery(filter)}`);
}

export function fetchStats() {
  return request('/tanaman/stats');
}

export function createTanaman(payload) {
  return request('/tanaman', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function updateTanaman(id, payload) {
  return request(`/tanaman/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });
}

export function deleteTanaman(id) {
  return request(`/tanaman/${id}`, {
    method: 'DELETE',
  });
}

export function draftTanaman(text, adminToken) {
  return request('/ai/tanaman-draft', {
    method: 'POST',
    headers: { 'x-admin-token': adminToken },
    body: JSON.stringify({ text }),
  });
}
