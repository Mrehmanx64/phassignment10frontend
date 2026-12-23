import { createAuthClient } from 'better-auth/react';
import { inferAdditionalFields } from 'better-auth/client/plugins';
import { API } from '@/lib/api/client';
const text = { type: 'string', required: false } as const;
export const authClient = createAuthClient({ baseURL: API.replace(/\/api\/?$/, ''), plugins: [inferAdditionalFields({ user: { role: text, phone: text, district: text, address: text, farmName: text } })] });
export const nextPath = () => { const n = new URLSearchParams(location.search).get('next'); return n && /^\/(?![\/\\])/.test(n) ? n : '/dashboard'; };
