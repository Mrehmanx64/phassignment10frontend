'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import { useApi, PageHeader, DataTable, Modal } from '@/components/dashboard/ui';
import { api } from '@/lib/api/client';
const categories = ['Fruit', 'Vegetable', 'Rice & Grain', 'Fish', 'Honey & Dairy', 'Spice'];
const schema = z.object({ name: z.string().min(2, 'Required'), category: z.string().min(1, 'Choose a category'), image: z.url('Enter a valid image URL'), season: z.string().min(2, 'Required'), description: z.string().min(2, 'Required'), isActive: z.boolean() });
type Values = z.infer<typeof schema>;
type Crop = Values & { _id: string };
function CropForm({ crop, done }: { crop?: Crop; done: () => void }) {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<Values>({ resolver: zodResolver(schema), defaultValues: crop ?? { name: '', category: '', image: '', season: '', description: '', isActive: true } });
  const save = handleSubmit(async (v) => { try { await api(crop ? `/crops/${crop._id}` : '/crops', v, crop ? 'PATCH' : 'POST'); toast.success('Crop saved'); done(); } catch (e) { toast.error((e as Error).message); } });
  const wrap = (n: keyof Values, label: string, control: React.ReactNode) => <label className="grid gap-1 text-sm">{label}{control}<span className="text-danger">{errors[n]?.message}</span></label>;
  return <form onSubmit={save} className="grid gap-3 sm:grid-cols-2">{wrap('name', 'Name', <input className="field" {...register('name')} />)}
    {wrap('category', 'Category', <select className="field" {...register('category')}><option value="">Choose</option>{categories.map((c) => <option key={c}>{c}</option>)}</select>)}
    {wrap('image', 'Image URL', <input className="field" {...register('image')} />)}{wrap('season', 'Season', <input className="field" {...register('season')} />)}
    <div className="sm:col-span-2">{wrap('description', 'Description', <textarea className="field" {...register('description')} />)}</div><label><input type="checkbox" {...register('isActive')} /> Active</label>
    <button className="btn sm:col-span-2" disabled={isSubmitting}>Save crop</button></form>;
}
export default function Crops() {
  const { data, error, reload } = useApi<Crop[]>('/admin/crops'), [edit, setEdit] = useState<Crop | 'new'>(), [del, setDel] = useState<Crop>();
  async function toggle(c: Crop) { try { await api(`/crops/${c._id}`, { isActive: !c.isActive }, 'PATCH'); toast.success('Status updated'); reload(); } catch (e) { toast.error((e as Error).message); } }
  async function remove(c: Crop) { setDel(undefined); try { const r = await api(`/crops/${c._id}`, undefined, 'DELETE'); toast.success(r.data.deactivated ? 'Used by batches, so it was deactivated' : 'Crop deleted'); reload(); } catch (e) { toast.error((e as Error).message); } }
  return <><PageHeader title="Manage Crops" text="The crop list batches are created from." /><button className="btn" onClick={() => setEdit('new')}>Add crop</button>
    <DataTable rows={data} error={error} empty="No crops yet." columns={[['Image', (c) => <img src={c.image} alt="" className="size-11 rounded object-cover" />], ['Name', (c) => c.name], ['Category', (c) => c.category], ['Season', (c) => c.season], ['Status', (c) => <span className={c.isActive ? 'text-leaf font-semibold' : 'text-muted'}>{c.isActive ? 'Active' : 'Inactive'}</span>],
      ['Actions', (c) => <div className="flex flex-wrap justify-end gap-2"><button className="underline" onClick={() => setEdit(c)}>Edit</button><button className="underline" onClick={() => toggle(c)}>{c.isActive ? 'Deactivate' : 'Activate'}</button><button className="underline text-danger" onClick={() => setDel(c)}>Delete</button></div>]]} />
    {edit && <Modal title={edit === 'new' ? 'Add crop' : 'Edit crop'} close={() => setEdit(undefined)}><CropForm crop={edit === 'new' ? undefined : edit} done={() => { setEdit(undefined); reload(); }} /></Modal>}
    {del && <Modal title="Delete crop?" close={() => setDel(undefined)}><p>Delete {del.name}?</p><button className="btn bg-danger" onClick={() => remove(del)}>Confirm</button></Modal>}</>;
}
