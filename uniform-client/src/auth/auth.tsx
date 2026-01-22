import api, { setAuthToken } from '../api/client';

export async function login(email: string, password: string) {
  const res = await api.post('/auth/login', { email, password });
  const token = res.data.token as string;
  localStorage.setItem('token', token);
  setAuthToken(token);
}

export async function register(email: string, password: string, fullName?: string, department?: string) {
  await api.post('/auth/register', { email, password, fullName, department });
}

export function logout() {
  localStorage.removeItem('token');
  setAuthToken(null);
  window.location.href = '/login';
}

export function bootstrapAuth() {
  const token = localStorage.getItem('token');
  setAuthToken(token);
}
