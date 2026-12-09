// Secure fetch wrapper for the Django REST API.
// - Session and JWT cookies are HttpOnly, so JavaScript never reads or stores them.
// - Unsafe requests send the CSRF token from the non-HttpOnly csrftoken cookie.
// - Nothing is logged, and server error details are not shown to users.
const env = import.meta.env || {};
const API_BASE = env.VITE_API_URL || '';   // empty means same origin, through a reverse proxy
const UNSAFE = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);

export class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

const MESSAGES = {
  0: 'Network problem. Check your connection and try again.',
  400: 'Please check the details and try again.',
  401: 'Your session has ended. Please log in again.',
  403: 'You do not have permission to do that.',
  404: 'We could not find that.',
  409: 'That already exists.',
  429: 'Too many attempts. Please wait a few minutes and try again.',
};

function csrfToken() {
  if (typeof document === 'undefined') return '';
  const m = document.cookie.match(/(?:^|;\s*)csrftoken=([^;]+)/);
  return m ? decodeURIComponent(m[1]) : '';
}

export async function api(path, { method = 'GET', body } = {}) {
  if (env.PROD && API_BASE && !API_BASE.startsWith('https://')) {
    throw new ApiError(0, 'The API must use HTTPS in production.');
  }
  const headers = { Accept: 'application/json' };
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (UNSAFE.has(method)) headers['X-CSRFToken'] = csrfToken();

  let res;
  try {
    res = await fetch(API_BASE + path, {
      method,
      headers,
      credentials: 'include',
      cache: 'no-store',
      referrerPolicy: 'strict-origin-when-cross-origin',
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError(0, MESSAGES[0]);
  }
  // A 401 outside the login call means the session has expired.
  if (res.status === 401 && !path.startsWith('/api/auth/login')) {
    window.dispatchEvent(new Event('hungryto:session-expired'));
  }
  if (res.status === 204) return null;
  const data = await res.json().catch(() => null);
  if (!res.ok) throw new ApiError(res.status, MESSAGES[res.status] || 'Something went wrong. Please try again.');
  return data;
}