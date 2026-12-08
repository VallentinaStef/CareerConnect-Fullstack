
const API_URL = 'http://localhost:3000/api';

async function request(endpoint, options = {}) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      data.message || `Request gagal (${response.status})`
    );
  }

  return data;
}

export function registerAPI(payload) {
  return request('/auth/register', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function loginAPI(payload) {
  return request('/auth/login', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function getProfileAPI(token) {
  return request('/auth/profile', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}
