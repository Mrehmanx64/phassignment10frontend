'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useApi, PageHeader, DataTable, StatusBadge, Chips } from '@/components/dashboard/ui';
import { day } from '@/components/BatchCard';
import type { Batch } from '@/types';
export default function AllBatches() {
  const { data, error } = useApi<Batch[]>('/admin/batches'), [filter, setFilter] = useState('all');
  const rows = data?.filter((b) => filter === 'all' || (filter === 'sold out' ? !b.availableKg : b.status === filter)).map((b) => ({ ...b, _id: b.id }));
  return <><PageHeader title="All Batches" text="Every listing on the platform." /><Chips options={['all', 'open', 'dispatched', 'delivered', 'cancelled', 'sold out']} value={filter} set={setFilter} />
    <DataTable rows={rows} error={error} empty="No batches in this view." columns={[['Image', (b) => <img src={b.image} alt="" className="size-11 rounded object-cover" />], ['Title', (b) => <Link className="underline" href={`/batches/${b.id}`}>{b.title}</Link>], ['Crop', (b) => b.cropName], ['Operator', (b) => b.operatorName], ['District', (b) => b.district], ['Harvest', (b) => day(b.harvestDate)], ['Sold / Total', (b) => `${b.totalKg - b.availableKg} / ${b.totalKg}`], ['Status', (b) => <StatusBadge value={b.status} />]]} /></>;
}
