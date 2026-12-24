'use client';
import { useState } from 'react';
import { useApi, PageHeader, StatCard, DataTable, StatusBadge, Chips } from '@/components/dashboard/ui';
import { day } from '@/components/BatchCard';
export default function Transactions() {
  const { data, error } = useApi<any[]>('/admin/payments'), stats = useApi<any>('/admin/stats'), [filter, setFilter] = useState('all'), [term, setTerm] = useState('');
  const rows = data?.filter((p) => (filter === 'all' || p.status === filter) && [p.tranId, p.buyerEmail, p.operatorEmail, p.cropName].join(' ').toLowerCase().includes(term.toLowerCase()));
  return <><PageHeader title="Transactions" text="All payment records." /><div className="max-w-xs"><StatCard label="Total valid revenue (৳)" value={stats.data?.totalRevenue ?? '…'} /></div>
    <input aria-label="Search transactions" className="field w-full max-w-sm" placeholder="Search ID, buyer, operator or crop" value={term} onChange={(e) => setTerm(e.target.value)} /><Chips options={['all', 'VALID', 'FAILED', 'CANCELLED']} value={filter} set={setFilter} />
    <DataTable rows={rows} error={error} empty="No transactions match." columns={[['Transaction ID', (p: any) => <code className="text-xs">{p.tranId}</code>], ['Buyer', (p) => p.buyerEmail], ['Operator', (p) => p.operatorEmail], ['Crop', (p) => p.cropName], ['Amount', (p) => `৳${p.amount}`], ['Method', (p) => p.cardType ?? 'Not recorded'], ['Status', (p) => <StatusBadge value={p.status} />], ['Date', (p) => day(p.createdAt)]]} /></>;
}
