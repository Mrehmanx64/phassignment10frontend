export const API = process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:5000/api';
export async function api<T = any>(path: string, body?: unknown, method = body ? 'POST' : 'GET'): Promise<T> {
  const t = await fetch(`${API}/auth/token`, { credentials: 'include' });
  const token = t.ok ? (await t.json()).token : null;
  const res = await fetch(API + path, { method, body: body ? JSON.stringify(body) : undefined, headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) } });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json.message ?? 'Request failed');
  return json;
}
