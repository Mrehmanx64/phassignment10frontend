'use client';
import { useState } from 'react';
import { toast } from 'sonner';
import { useApi, PageHeader, DataTable, Modal, Chips, Avatar } from '@/components/dashboard/ui';
import { day } from '@/components/BatchCard';
import { api } from '@/lib/api/client';
export default function ManageUsers() {
  const { data, error, reload } = useApi<any[]>('/admin/users'), [filter, setFilter] = useState('all'), [view, setView] = useState<any>();
  async function verify(u: any) { try { await api(`/admin/users/${u._id}/verify`, { isVerified: !u.isVerified }, 'PATCH'); toast.success(u.isVerified ? 'Operator unverified' : 'Operator verified'); reload(); } catch (e) { toast.error((e as Error).message); } }
  return <><PageHeader title="Manage Users" text="Accounts and operator verification." /><Chips options={['all', 'user', 'operator', 'admin']} value={filter} set={setFilter} />
    <DataTable rows={data?.filter((u) => filter === 'all' || u.role === filter)} error={error} empty="No users in this view." columns={[['Photo', (u: any) => <Avatar src={u.image} name={u.name} />], ['Name', (u) => u.name], ['Email', (u) => u.email], ['Role', (u) => <span className="capitalize">{u.role}</span>], ['District', (u) => u.district], ['Joined', (u) => (u.createdAt ? day(u.createdAt) : '')],
      ['Verification', (u) => (u.role === 'operator' ? (u.isVerified ? 'Verified' : 'Pending') : '')],
      ['Actions', (u) => <div className="flex flex-wrap justify-end gap-2"><button className="underline" onClick={() => setView(u)}>View</button>{u.role === 'operator' && <button className="underline" onClick={() => verify(u)}>{u.isVerified ? 'Unverify' : 'Verify'}</button>}</div>]]} />
    {view && <Modal title={view.name} close={() => setView(undefined)}><Avatar src={view.image} name={view.name} /><p>{view.email}<br />{view.phone}<br />{view.address}, {view.district}<br />{view.farmName}</p></Modal>}</>;
}
