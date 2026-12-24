'use client';
import Link from 'next/link';
import { useApi, PageHeader, StatCard, DataTable, StatusBadge } from '@/components/dashboard/ui';
import { orderColumns, orderStatus, paymentColumns } from '@/components/dashboard/columns';
import type { Order, Payment } from '@/types';
export default function Overview() {
  const orders = useApi<Order[]>('/orders/my'), payments = useApi<Payment[]>('/payments/my');
  const all = orders.data ?? [], paid = all.filter((o) => o.paymentStatus === 'paid'), show = (n: number) => (orders.data ? n : '…');
  return <><PageHeader title="Overview" text="Your pre-orders at a glance." />
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><StatCard label="Total Orders" value={show(all.length)} /><StatCard label="Active Orders" value={show(paid.filter((o) => ['confirmed', 'dispatched'].includes(o.status)).length)} />
      <StatCard label="Total Kg Purchased" value={show(paid.reduce((s, o) => s + o.quantityKg, 0))} /><StatCard label="Total Spent" value={show(paid.reduce((s, o) => s + o.totalAmount, 0))} /></div>
    <div className="flex flex-wrap items-center gap-3">{[...new Set(all.map(orderStatus))].map((s) => <span key={s} className="flex items-center gap-1"><StatusBadge value={s} />{all.filter((o) => orderStatus(o) === s).length}</span>)}</div>
    <div className="flex flex-wrap gap-3"><Link href="/batches" className="btn">Browse harvests</Link><Link href="/dashboard/user/orders" className="btn btn-alt">All orders</Link></div>
    <h2>Recent orders</h2><DataTable rows={orders.data?.slice(0, 5)} error={orders.error} columns={orderColumns} empty="No orders yet. Browse harvests to reserve your first." />
    <h2>Recent payments</h2><DataTable rows={payments.data?.slice(0, 3)} error={payments.error} columns={paymentColumns} empty="No payments yet." /></>;
}
