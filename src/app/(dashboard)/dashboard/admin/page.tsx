'use client';
import Link from 'next/link';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { useApi, PageHeader, StatCard, DataTable, StatusBadge } from '@/components/dashboard/ui';
import type { Batch } from '@/types';
const Chart = ({ title, data, k }: { title: string; data?: object[]; k: string }) => <section className="h-72 rounded-xl border border-line bg-white p-4"><h2 className="!text-lg">{title}</h2><ResponsiveContainer height="85%"><BarChart data={data}><XAxis dataKey="_id" fontSize={11} /><YAxis fontSize={11} allowDecimals={false} /><Tooltip /><Bar dataKey={k} fill={k === 'revenue' ? '#174C35' : '#E9A23B'} radius={4} /></BarChart></ResponsiveContainer></section>;
export default function AdminOverview() {
  const stats = useApi<any>('/admin/stats'), users = useApi<any[]>('/admin/users'), tx = useApi<any[]>('/admin/payments'), batches = useApi<Batch[]>('/admin/batches'), s = stats.data;
  return <><PageHeader title="Admin overview" text="Platform activity." />{stats.error && <p role="alert" className="text-danger">{stats.error}</p>}
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">{[['Total Users', s?.totalUsers], ['Operators', s?.totalOperators], ['Pending Verifications', s?.pendingVerifications], ['Total Batches', s?.totalBatches], ['Revenue (৳)', s?.totalRevenue]].map(([l, v]) => <StatCard key={l} label={l} value={v ?? '…'} />)}</div>
    <div className="grid gap-4 lg:grid-cols-2"><Chart title="Revenue by category" data={s?.byCategory} k="revenue" /><Chart title="Orders per month" data={s?.ordersByMonth} k="orders" /></div>
    <h2>Waiting for verification</h2><DataTable rows={users.data?.filter((u) => u.role === 'operator' && !u.isVerified)} error={users.error} empty="No operators waiting." columns={[['Name', (u: any) => u.name], ['Farm', (u) => u.farmName], ['District', (u) => u.district], ['Review', () => <Link className="underline" href="/dashboard/admin/users">Open users</Link>]]} />
    <h2>Recent transactions</h2><DataTable rows={tx.data?.slice(0, 5)} error={tx.error} empty="No transactions yet." columns={[['Buyer', (p: any) => p.buyerId?.name], ['Amount', (p) => `৳${p.amount}`], ['Status', (p) => <StatusBadge value={p.status} />]]} />
    <h2>Recent batches</h2><DataTable rows={batches.data?.slice(0, 5).map((b) => ({ ...b, _id: b.id }))} error={batches.error} empty="No batches yet." columns={[['Title', (b) => b.title], ['Farm', (b) => b.farmName], ['Status', (b) => <StatusBadge value={b.status} />]]} /></>;
}
