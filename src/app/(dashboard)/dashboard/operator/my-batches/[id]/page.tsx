'use client';
import { useParams } from 'next/navigation';
import { useApi, PageHeader, StatCard, DataTable, StatusBadge } from '@/components/dashboard/ui';
import type { Batch } from '@/types';
export default function BatchOrders() {
  const { id } = useParams<{ id: string }>(), batch = useApi<Batch>(`/batches/${id}`), orders = useApi<any[]>(`/batches/${id}/orders`);
  const b = batch.data, paid = orders.data?.filter((o) => o.paymentStatus === 'paid') ?? [];
  return <><PageHeader title={b?.title ?? 'Batch orders'} text={b ? `${b.cropName}, ${b.district}` : 'Loading batch…'} />
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><StatCard label="Total orders" value={orders.data?.length ?? '…'} /><StatCard label="Kg sold" value={paid.reduce((s, o) => s + o.quantityKg, 0)} /><StatCard label="Remaining kg" value={b?.availableKg ?? '…'} /><StatCard label="Revenue (৳)" value={paid.reduce((s, o) => s + o.totalAmount, 0)} /></div>
    <DataTable rows={orders.data} error={orders.error} empty="No orders for this batch yet." columns={[['Buyer', (o: any) => o.buyerName], ['Phone', (o) => o.buyerPhone], ['District', (o) => o.deliveryDistrict], ['Address', (o) => o.deliveryAddress], ['Kg', (o) => o.quantityKg], ['Amount', (o) => `৳${o.totalAmount}`], ['Order', (o) => <StatusBadge value={o.status} />], ['Payment', (o) => <StatusBadge value={o.paymentStatus} />]]} /></>;
}
