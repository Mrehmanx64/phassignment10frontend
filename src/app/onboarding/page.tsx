'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import Logo from '@/components/Logo';
import { authClient, nextPath } from '@/lib/auth/client';
import { districts } from '@/lib/constants/districts';

const schema = z.object({ phone: z.string().min(8, 'Enter a phone number'), district: z.string().min(1, 'Choose your district'), address: z.string().min(5, 'Enter your address') });

function Details({ user }: { user: any }) {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(schema), defaultValues: { phone: user.phone ?? '', district: user.district ?? '', address: user.address ?? '' } });
  const save = handleSubmit(async (details) => {
    const { error } = await authClient.updateUser(details);
    if (error) { toast.error(error.message ?? 'Could not save'); return; }
    location.assign(nextPath());
  });
  return <form onSubmit={save} className="grid gap-4">
    <label className="grid gap-1 text-sm">Phone<input type="tel" className="field" {...register('phone')} /><span className="text-danger">{errors.phone?.message as string}</span></label>
    <label className="grid gap-1 text-sm">District<select className="field" {...register('district')}><option value="">Choose</option>{districts.map((d: string) => <option key={d}>{d}</option>)}</select><span className="text-danger">{errors.district?.message as string}</span></label>
    <label className="grid gap-1 text-sm">{user.role === 'operator' ? 'Farm address' : 'Delivery address'}<textarea rows={3} className="field" {...register('address')} /><span className="text-danger">{errors.address?.message as string}</span></label>
    <button className="btn" disabled={isSubmitting}>{isSubmitting ? 'Saving…' : 'Finish setup'}</button>
  </form>;
}

export default function Onboarding() {
  const { data, isPending } = authClient.useSession(), router = useRouter();
  useEffect(() => { if (!isPending && !data) router.replace('/login'); }, [isPending, data, router]);
  return <main className="wrap max-w-lg space-y-6 py-12"><Logo />
    {data ? <><div className="space-y-2"><h1>Welcome, {data.user.name.split(' ')[0]}</h1><p className="text-muted">A few details so your harvest reaches the right door.</p></div><Details user={data.user} /></>
      : <div className="h-64 animate-pulse rounded-xl bg-line" />}
  </main>;
}
