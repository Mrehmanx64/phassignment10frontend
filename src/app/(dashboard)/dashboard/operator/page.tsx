'use client';
import Link from 'next/link';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { useApi, PageHeader, StatCard, DataTable, StatusBadge } from '@/components/dashboard/ui';
import Verification from '@/components/dashboard/Verification';
import { authClient } from '@/lib/auth/client';
import type { Batch } from '@/types';
export default function Overview() {
  const user = authClient.useSession().data?.user as { isVerified?: boolean } | undefined;
  const stats = useApi<any>('/operator/stats'), batches = useApi<Batch[]>('/operator/batches'), orders = useApi<any[]>('/operator/orders'), s = stats.data;
  const sales = batches.data?.slice(0, 8).map((b) => ({ name: b.cropName, sold: b.totalKg - b.availableKg }));
  return <><PageHeader title="Operator overview" text="Your harvests and sales." />{user && !user.isVerified && <Verification />}
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{[['Total Batches', s?.totalBatches], ['Open Batches', s?.openBatches], ['Total Kg Sold', s?.totalSoldKg], ['Total Revenue (৳)', s?.totalRevenue]].map(([l, v]) => <StatCard key={l} label={l} value={v ?? '…'} />)}</div>
    <div className="flex gap-3">{user?.isVerified && <Link className="btn" href="/dashboard/operator/add-batch">Add batch</Link>}<Link className="btn btn-alt" href="/dashboard/operator/my-batches">My batches</Link></div>
    <section className="h-72 rounded-xl border border-line bg-white p-4"><h2>Kg sold by batch</h2><ResponsiveContainer height="85%"><BarChart data={sales}><XAxis dataKey="name" fontSize={12} /><YAxis fontSize={12} /><Tooltip /><Bar dataKey="sold" fill="#174C35" radius={4} /></BarChart></ResponsiveContainer></section>
    <h2>Recent batches</h2><DataTable rows={batches.data?.slice(0, 5).map((b) => ({ ...b, _id: b.id }))} error={batches.error} empty="No batches yet." columns={[['Title', (b) => b.title], ['Sold', (b) => `${b.totalKg - b.availableKg} / ${b.totalKg} kg`], ['Status', (b) => <StatusBadge value={b.status} />]]} />
    <h2>Recent orders</h2><DataTable rows={orders.data?.slice(0, 5)} error={orders.error} empty="No orders yet." columns={[['Buyer', (o: any) => o.buyerId?.name], ['Batch', (o) => o.batchId?.title], ['Kg', (o) => o.quantityKg], ['Amount', (o) => `৳${o.totalPrice}`], ['Status', (o) => <StatusBadge value={o.status} />]]} /></>;
}
