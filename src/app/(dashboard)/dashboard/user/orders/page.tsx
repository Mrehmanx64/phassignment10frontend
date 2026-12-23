'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useApi, PageHeader, DataTable } from '@/components/dashboard/ui';
import { orderColumns, orderStatus } from '@/components/dashboard/columns';
import type { Order } from '@/types';
export default function MyOrders() {
  const { data, error } = useApi<Order[]>('/orders/my'), [filter, setFilter] = useState('all'), [view, setView] = useState<Order>();
  return <><PageHeader title="My Orders" text="Track every harvest you reserved." />
    <div className="flex flex-wrap gap-2">{['all', 'confirmed', 'dispatched', 'delivered', 'cancelled', 'failed'].map((f) => <button key={f} onClick={() => setFilter(f)} className={`rounded-full border px-4 py-1.5 capitalize ${filter === f ? 'border-forest bg-forest text-white' : 'border-line bg-white'}`}>{f}</button>)}</div>
    <DataTable rows={data?.filter((o) => filter === 'all' || orderStatus(o) === filter)} error={error} empty="No orders in this view." columns={[...orderColumns, ['Details', (o) => <button className="underline" onClick={() => setView(o)}>View Details</button>]]} />
    {view && <div className="fixed inset-0 z-50 grid place-items-center bg-ink/50 p-4" role="dialog" aria-modal="true" aria-label="Order details" onKeyDown={(e) => e.key === 'Escape' && setView(undefined)}>
      <div className="w-full max-w-md space-y-2 rounded-xl bg-white p-6"><h2>{view.batchId?.title ?? 'Order'}</h2><p>{view.quantityKg} kg, ৳{view.totalPrice}</p><p>{view.deliveryAddress}, {view.deliveryDistrict}</p><p>{view.phone}</p><p className="break-all text-sm text-muted">Order {view._id}</p>
        <div className="flex gap-3 pt-3">{view.batchId && <Link className="btn" href={`/batches/${view.batchId._id}`}>View batch</Link>}<button autoFocus className="btn btn-alt" onClick={() => setView(undefined)}>Close</button></div></div></div>}</>;
}
