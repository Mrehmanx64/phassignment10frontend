'use client';
import { useState } from 'react';
import Link from 'next/link';
import { toast } from 'sonner';
import { useApi, PageHeader, DataTable, StatusBadge, Modal } from '@/components/dashboard/ui';
import BatchForm from '@/components/dashboard/BatchForm';
import { day } from '@/components/BatchCard';
import { api } from '@/lib/api/client';
import type { Batch } from '@/types';
export default function MyBatches() {
  const { data, error, reload } = useApi<Batch[]>('/operator/batches');
  const [edit, setEdit] = useState<Batch>(), [ask, setAsk] = useState<{ title: string; text: string; run: () => Promise<void> }>(), [busy, setBusy] = useState(false);
  async function send(path: string, body: unknown, method: string) { setBusy(true); try { await api(path, body, method); toast.success('Done'); reload(); } catch (e) { toast.error((e as Error).message); } setBusy(false); }
  const move = (b: Batch, status: string) => send(`/batches/${b.id}/status`, { status }, 'PATCH');
  const act = (label: string, run: () => void) => <button className="underline disabled:opacity-40" disabled={busy} onClick={run}>{label}</button>;
  return <><PageHeader title="My Batches" text="Manage your listings and their status." />
    <DataTable rows={data?.map((b) => ({ ...b, _id: b.id }))} error={error} empty="No batches yet. Add your first harvest." columns={[
      ['Image', (b) => <img src={b.image} alt="" className="size-11 rounded object-cover" />], ['Title', (b) => b.title], ['Crop', (b) => b.cropName], ['Harvest', (b) => day(b.harvestDate)], ['Sold / Total', (b) => `${b.totalKg - b.availableKg} / ${b.totalKg}`], ['৳/kg', (b) => b.pricePerKg], ['Status', (b) => <StatusBadge value={b.status} />],
      ['Actions', (b) => <div className="flex flex-wrap justify-end gap-2"><Link className="underline" href={`/batches/${b.id}`}>View</Link><Link className="underline" href={`/dashboard/operator/my-batches/${b.id}`}>Orders</Link>
        {b.status === 'open' && <>{act('Edit', () => setEdit(b))}{act('Dispatch', () => move(b, 'dispatched'))}{act('Cancel batch', () => setAsk({ title: 'Cancel batch?', text: 'Paid orders become Refund Pending. This cannot be undone.', run: () => move(b, 'cancelled') }))}</>}
        {b.status === 'dispatched' && act('Delivered', () => move(b, 'delivered'))}{act('Delete', () => setAsk({ title: 'Delete batch?', text: `Delete “${b.title}” permanently?`, run: () => send(`/batches/${b.id}`, undefined, 'DELETE') }))}</div>]]} />
    {edit && <Modal title="Edit batch" close={() => setEdit(undefined)}><BatchForm batch={edit} done={() => { setEdit(undefined); reload(); }} /></Modal>}
    {ask && <Modal title={ask.title} close={() => setAsk(undefined)}><p>{ask.text}</p><button className="btn bg-danger" onClick={() => { ask.run(); setAsk(undefined); }}>Confirm</button></Modal>}</>;
}
