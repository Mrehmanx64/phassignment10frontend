'use client';
import { useEffect, useState } from 'react';
import { api } from '@/lib/api/client';
export function useApi<T>(path: string) {
  const [data, setData] = useState<T>(), [error, setError] = useState('');
  useEffect(() => { api(path).then((r) => setData(r.data)).catch((e) => setError(e.message)); }, [path]);
  return { data, error };
}
export const PageHeader = ({ title, text }: { title: string; text: string }) => <header><h1 className="text-2xl md:text-3xl">{title}</h1><p className="text-muted">{text}</p></header>;
export const StatCard = ({ label, value }: { label: string; value: React.ReactNode }) => <div className="rounded-xl border border-line border-t-4 border-t-harvest bg-white p-5"><p className="text-sm text-muted">{label}</p><p className="font-display text-3xl font-bold text-forest">{value}</p></div>;
const tone: Record<string, string> = { confirmed: 'bg-leaf/15 text-forest', paid: 'bg-leaf/15 text-forest', delivered: 'bg-forest text-white', VALID: 'bg-leaf/15 text-forest', dispatched: 'bg-harvest/25', pending: 'bg-harvest/25', refund_pending: 'bg-harvest/25' };
export const StatusBadge = ({ value }: { value: string }) => <span className={`whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${tone[value] ?? 'bg-danger/15 text-danger'}`}>{value.replace('_', ' ')}</span>;
export type Column<T> = [string, (row: T) => React.ReactNode];
export function DataTable<T extends { _id: string }>({ rows, columns, error, empty }: { rows?: T[]; columns: Column<T>[]; error?: string; empty: string }) {
  if (error) return <p role="alert" className="text-danger">{error}</p>;
  if (!rows) return <div className="space-y-2">{[1, 2, 3].map((i) => <div key={i} className="h-14 animate-pulse rounded-lg bg-line" />)}</div>;
  if (!rows.length) return <p className="rounded-xl border border-dashed border-line bg-white p-10 text-center text-muted">{empty}</p>;
  return <>
    <div className="hidden overflow-x-auto rounded-xl border border-line bg-white md:block"><table className="w-full text-left text-sm"><thead><tr>{columns.map(([h]) => <th key={h} className="p-3 font-semibold">{h}</th>)}</tr></thead>
      <tbody>{rows.map((r) => <tr key={r._id} className="border-t border-line hover:bg-paper">{columns.map(([h, cell]) => <td key={h} className="p-3">{cell(r)}</td>)}</tr>)}</tbody></table></div>
    <div className="space-y-3 md:hidden">{rows.map((r) => <dl key={r._id} className="space-y-2 rounded-xl border border-line bg-white p-4 text-sm">{columns.map(([h, cell]) => <div key={h} className="flex items-center justify-between gap-3"><dt className="text-muted">{h}</dt><dd className="min-w-0 break-all text-right">{cell(r)}</dd></div>)}</dl>)}</div></>;
}
