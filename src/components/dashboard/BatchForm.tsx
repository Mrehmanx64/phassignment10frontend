'use client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import { useApi } from './ui';
import { api } from '@/lib/api/client';
import { districts } from '@/lib/constants/districts';
import type { Batch } from '@/types';
export default function BatchForm({ batch, done }: { batch?: Batch; done: () => void }) {
  const crops = useApi<{ _id: string; name: string }[]>('/crops');
  if (!crops.data) return <p>{crops.error || 'Loading crops…'}</p>;
  return <Fields batch={batch} done={done} crops={crops.data} />;
}
function Fields({ batch, done, crops }: { batch?: Batch; done: () => void; crops: { _id: string; name: string }[] }) {
  const sold = batch ? batch.totalKg - batch.availableKg : 0;
  const num = z.number('Enter a number').positive('Must be above 0');
  const schema = z.object({ cropId: z.string().min(1, 'Choose a crop'), title: z.string().min(2, 'Required'), description: z.string().min(2, 'Required'), images: z.url('Enter a valid image URL'), district: z.string().min(1, 'Choose a district'),
    harvestDate: z.string().refine((d) => new Date(d) > new Date(), 'Pick a future date'), totalKg: num.min(sold, `${sold} kg already sold`), pricePerKg: num, minOrderKg: num.int('Whole kg'), deliveryCharge: z.number('Enter a number').min(0) })
    .refine((d) => d.minOrderKg <= d.totalKg, { path: ['minOrderKg'], message: 'Cannot exceed total kg' });
  type V = z.infer<typeof schema>;
  const { register, handleSubmit, getValues, setValue, formState: { errors, dirtyFields, isSubmitting } } = useForm<V>({ resolver: zodResolver(schema),
    defaultValues: batch ? { cropId: batch.cropId, title: batch.title, description: batch.description, images: batch.image, district: batch.district, harvestDate: batch.harvestDate.slice(0, 10), totalKg: batch.totalKg, pricePerKg: batch.pricePerKg, minOrderKg: batch.minOrderKg, deliveryCharge: batch.deliveryCharge } : { cropId: '', district: '' } });
  const submit = handleSubmit(async (values) => {
    const all = { ...values, images: [values.images] };
    const body = batch ? Object.fromEntries(Object.entries(all).filter(([k]) => dirtyFields[k as keyof V])) : all;
    try { await api(batch ? `/batches/${batch.id}` : '/batches', body, batch ? 'PATCH' : 'POST'); toast.success('Batch saved'); done(); } catch (e) { toast.error((e as Error).message); }
  });
  async function generate() {
    const { cropId, district } = getValues(), cropName = crops.find((c) => c._id === cropId)?.name;
    if (!cropName || !district) { toast.error('Choose crop and district first'); return; }
    try { const r = await api('/ai/description', { cropName, district, keywords: getValues('title') || 'fresh harvest' }); setValue('description', r.data.reply, { shouldDirty: true }); } catch (e) { toast.error((e as Error).message); }
  }
  const wrap = (name: keyof V, label: string, control: React.ReactNode) => <label className="grid content-start gap-1 text-sm">{label}{control}<span className="text-danger">{errors[name]?.message}</span></label>;
  const input = (name: keyof V, label: string, type = 'text') => wrap(name, label, <input type={type} step="any" className="field" {...register(name, { valueAsNumber: type === 'number' })} />);
  return <form onSubmit={submit} className="grid gap-3 sm:grid-cols-2">
    {wrap('cropId', 'Crop', <select className="field" {...register('cropId')}><option value="">Choose</option>{crops.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}</select>)}{input('title', 'Batch title')}
    <div className="sm:col-span-2">{wrap('description', 'Description', <textarea rows={3} className="field" {...register('description')} />)}<button type="button" className="text-sm text-forest underline" onClick={generate}>Generate with AI (uses crop, district, title)</button></div>
    {input('images', 'Image URL')}{wrap('district', 'District', <select className="field" {...register('district')}><option value="">Choose</option>{districts.map((d: string) => <option key={d}>{d}</option>)}</select>)}
    {input('harvestDate', 'Harvest date', 'date')}{input('totalKg', 'Total kg', 'number')}{input('pricePerKg', 'Price per kg (৳)', 'number')}{input('minOrderKg', 'Minimum order (kg)', 'number')}{input('deliveryCharge', 'Delivery charge (৳)', 'number')}
    <button className="btn sm:col-span-2" disabled={isSubmitting}>{isSubmitting ? 'Saving…' : 'Save batch'}</button></form>;
}
