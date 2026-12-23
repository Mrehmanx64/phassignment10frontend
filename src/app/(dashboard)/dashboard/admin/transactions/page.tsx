'use client';
import { useState } from 'react';
import { useApi, PageHeader, StatCard, DataTable, StatusBadge, Chips } from '@/components/dashboard/ui';
import { day } from '@/components/BatchCard';
export default function Transactions() {
  const { data, error } = useApi<any[]>('/admin/payments'), stats = useApi<any>('/admin/stats'), [filter, setFilter] = useState('all'), [term, setTerm] = useState('');
  const batch = (p: any) => p.orderId?.batchId;
  const rows = data?.filter((p) => (filter === 'all' || p.status === filter) && [p.transactionId, p.buyerId?.name, batch(p)?.operatorId?.farmName, batch(p)?.cropId?.name].join(' ').toLowerCase().includes(term.toLowerCase()));
  return <><PageHeader title="Transactions" text="All payment records." /><div className="max-w-xs"><StatCard label="Total valid revenue (৳)" value={stats.data?.totalRevenue ?? '…'} /></div>
    <input aria-label="Search transactions" className="field w-full max-w-sm" placeholder="Search ID, buyer, farm or crop" value={term} onChange={(e) => setTerm(e.target.value)} /><Chips options={['all', 'VALID', 'FAILED', 'CANCELLED']} value={filter} set={setFilter} />
    <DataTable rows={rows} error={error} empty="No transactions match." columns={[['Transaction ID', (p: any) => <code className="text-xs">{p.transactionId}</code>], ['Buyer', (p) => p.buyerId?.name], ['Operator', (p) => batch(p)?.operatorId?.farmName], ['Crop', (p) => batch(p)?.cropId?.name], ['Amount', (p) => `৳${p.amount}`], ['Method', (p) => p.gatewayResponse?.card_type ?? 'Not recorded'], ['Status', (p) => <StatusBadge value={p.status} />], ['Date', (p) => day(p.createdAt)]]} /></>;
}
