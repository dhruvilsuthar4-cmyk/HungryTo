import { api } from './api.js';

const env = import.meta.env || {};
// 'api' once the Django backend is running. 'demo' keeps the in-memory accounts for development.
export const AUTH_MODE = env.VITE_AUTH_MODE || 'demo';
// Demo accounts exist only in development builds. Production builds never use them.
export const DEMO_AUTH_ALLOWED = !env.PROD && AUTH_MODE === 'demo';

const toUser = u => ({ name: u.first_name || u.username || u.name, email: u.email, role: u.role });

export async function apiSignIn({ email, password }) {
  const data = await api('/api/auth/login/', { method: 'POST', body: { email, password } });
  return toUser(data.user);
}

// The role is never sent. The server always creates customer accounts from sign-up.
export async function apiSignUp({ name, email, phone, password }) {
  const data = await api('/api/auth/register/', { method: 'POST', body: { name, email, phone, password } });
  return toUser(data.user);
}

export async function apiSignOut() {
  await api('/api/auth/logout/', { method: 'POST' }).catch(() => {});
}