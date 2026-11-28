const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

export function getShortUrl(shortCode) {
  return `${API_BASE}/${shortCode}`;
}

async function request(path, options = {}) {
  const url = `${API_BASE}${path}`;
  const token = localStorage.getItem('token');

  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(url, {
    ...options,
    headers,
  });

  const contentType = response.headers.get('content-type');
  let data = null;
  if (contentType && contentType.includes('application/json')) {
    data = await response.json();
  } else {
    data = await response.text();
  }

  if (!response.ok) {
    const errorMsg =
      (data && data.error && typeof data.error === 'string' && data.error) ||
      (data && data.error && data.error._errors && data.error._errors.join(', ')) ||
      (data && data.data && typeof data.data === 'string' && data.data) ||
      (Array.isArray(data?.error) ? data.error.map(e => e.message || e).join(', ') : null) ||
      'Request failed with status ' + response.status;
    
    const err = new Error(errorMsg);
    err.status = response.status;
    err.data = data;
    throw err;
  }

  return data;
}

export const api = {
  async signup({ firstName, lastName, email, password }) {
    return request('/user/signup', {
      method: 'POST',
      body: JSON.stringify({ firstName, lastName, email, password }),
    });
  },

  async login({ email, password }) {
    return request('/user/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  },

  async getMe() {
    return request('/user/me');
  },

  async shortenUrl({ url, code }) {
    return request('/shorten', {
      method: 'POST',
      body: JSON.stringify({
        url,
        code: code && code.trim() ? code.trim() : undefined,
      }),
    });
  },

  async getCodes() {
    return request('/codes');
  },

  async deleteUrl(id) {
    return request(`/${id}`, {
      method: 'DELETE',
    });
  },

  async checkHealth() {
    try {
      const res = await fetch(`${API_BASE}/api/health`, { method: 'GET' });
      return res.ok;
    } catch {
      return false;
    }
  }
};
