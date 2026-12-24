'use client';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import { day, Skeletons } from '@/components/BatchCard';
import { BatchService } from '@/services/batch';
import { api } from '@/lib/api/client';
import { authClient } from '@/lib/auth/client';
import { districts } from '@/lib/constants/districts';
import type { Batch } from '@/types';
function PreOrder({ b, user, close }: { b: Batch; user: any; close: () => void }) {
  const schema = z.object({ buyerPhone: z.string().min(8, 'Enter a phone number'), deliveryDistrict: z.string().min(1, 'Choose a district'), deliveryAddress: z.string().min(5, 'Enter your address'),
    quantityKg: z.number('Enter a quantity').int('Whole kg only').min(b.minOrderKg, `Minimum ${b.minOrderKg} kg`).max(b.availableKg, `Only ${b.availableKg} kg left`) });
  const { register, handleSubmit, control, formState: { errors: e, isSubmitting } } = useForm({ resolver: zodResolver(schema), defaultValues: { buyerPhone: user.phone ?? '', deliveryDistrict: user.district ?? '', deliveryAddress: user.address ?? '', quantityKg: b.minOrderKg } });
  const kg = useWatch({ control, name: 'quantityKg' });
  const submit = handleSubmit(async (data) => { try { const r = await api('/orders', { ...data, batchId: b.id }); location.assign(r.data.url); await new Promise(() => {}); } catch (err) { toast.error((err as Error).message); } });
  const err = (m: unknown) => typeof m === "string" && <span className="text-sm text-danger">{m}</span>;
  return <div className="fixed inset-0 z-40 grid place-items-center bg-ink/50 p-4" role="dialog" aria-modal="true" aria-label="Pre-order" onKeyDown={(k) => k.key === 'Escape' && close()}>
    <form onSubmit={submit} className="grid max-h-full w-full max-w-md gap-3 overflow-y-auto rounded-xl bg-white p-6"><h2>Pre-order</h2>
      <input aria-label="Name" className="field" value={user.name} readOnly /><input aria-label="Email" className="field" value={user.email} readOnly />
      <input aria-label="Phone" autoFocus placeholder="Phone" className="field" {...register('buyerPhone')} />{err(e.buyerPhone?.message)}
      <select aria-label="District" className="field" {...register('deliveryDistrict')}><option value="">District</option>{districts.map((d: string) => <option key={d}>{d}</option>)}</select>{err(e.deliveryDistrict?.message)}
      <textarea aria-label="Address" placeholder="Delivery address" className="field" {...register('deliveryAddress')} />{err(e.deliveryAddress?.message)}
      <label>Quantity (kg)<input type="number" className="field w-full" {...register('quantityKg', { valueAsNumber: true })} /></label>{err(e.quantityKg?.message)}
      <p className="border-t border-dashed border-line pt-3">{kg || 0} kg × ৳{b.pricePerKg} + ৳{b.deliveryCharge} = <b>৳{(kg || 0) * b.pricePerKg + b.deliveryCharge}</b></p>
      <button className="btn" disabled={isSubmitting}>{isSubmitting ? 'Starting payment…' : 'Pay securely'}</button><button type="button" className="underline" onClick={close}>Close</button></form></div>;
}
export default function Details() {
  const { id } = useParams<{ id: string }>(), router = useRouter(), session = authClient.useSession(), user = session.data?.user;
  const [b, setB] = useState<Batch>(), [error, setError] = useState(''), [open, setOpen] = useState(false);
  useEffect(() => { BatchService.getBatchById(id).then(setB).catch((e) => setError(e.message)); }, [id]);
  if (error) return <p className="wrap py-20 text-center" role="alert">{error}</p>;
  if (!b) return <div className="wrap py-10"><Skeletons n={3} /></div>;
  const reason = b.status !== 'open' ? 'This batch is not open.' : !b.availableKg ? 'Sold out.' : new Date(b.harvestDate) <= new Date() ? 'Harvest date has passed.' : user && user.role !== 'user' ? 'Only buyers can place orders.' : '';
  return <div className="wrap grid gap-10 pt-10 lg:grid-cols-2"><div className="space-y-4"><img src={b.image} alt={b.cropName} className="aspect-[4/3] w-full rounded-xl object-cover" /><p>{b.description}</p><p className="text-muted">Farm: {b.farmName} ({b.operatorName}), {b.district}</p></div>
    <div className="space-y-4"><p className="text-leaf">{b.cropName}, {b.category}</p><h1 className="text-3xl">{b.title}</h1><p className="text-3xl font-bold">৳{b.pricePerKg}<span className="text-base text-muted"> / kg</span></p>
      <dl className="grid grid-cols-2 gap-2 border-y border-line py-4">{[['District', b.district], ['Harvest', day(b.harvestDate)], ['Minimum order', `${b.minOrderKg} kg`], ['Delivery charge', `৳${b.deliveryCharge}`]].map(([k, v]) => <div key={k}><dt className="text-sm text-muted">{k}</dt><dd>{v}</dd></div>)}</dl>
      <progress className="h-2 w-full accent-leaf" value={b.availableKg} max={b.totalKg} /><p>{b.availableKg} of {b.totalKg} kg available</p>
      <button className="btn w-full" disabled={!!reason || session.isPending} onClick={() => user ? setOpen(true) : router.push(`/login?next=/batches/${id}`)}>Pre-order Now</button>{reason && <p className="text-muted">{reason}</p>}</div>
    {open && user && !reason && <PreOrder b={b} user={user} close={() => setOpen(false)} />}</div>;
}
