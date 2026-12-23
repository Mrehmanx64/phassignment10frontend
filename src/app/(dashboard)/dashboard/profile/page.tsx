'use client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import { PageHeader } from '@/components/dashboard/ui';
import { authClient } from '@/lib/auth/client';
import { districts } from '@/lib/constants/districts';
const schema = z.object({ name: z.string().min(2, 'Enter your name'), image: z.union([z.literal(''), z.url('Enter a valid image URL')]), phone: z.string().min(8, 'Enter a phone number'), district: z.string().min(1, 'Choose a district'), address: z.string(), farmName: z.string() });
function ProfileForm({ user }: { user: any }) {
  const isOperator = user.role === 'operator';
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(schema), defaultValues: { name: user.name, image: user.image ?? '', phone: user.phone ?? '', district: user.district ?? '', address: user.address ?? '', farmName: user.farmName ?? '' } });
  const save = handleSubmit(async ({ farmName, image, ...d }) => { const { error } = await authClient.updateUser({ ...d, image: image || null, ...(isOperator && { farmName }) }); if (error) toast.error(error.message ?? 'Could not save'); else toast.success('Profile updated'); });
  const field = (name: keyof z.infer<typeof schema>, label: string) => <label className="grid gap-1 text-sm">{label}<input className="field" {...register(name)} /><span className="text-danger">{errors[name]?.message as string}</span></label>;
  return <form onSubmit={save} className="grid max-w-2xl gap-3 rounded-xl border border-line bg-white p-6 sm:grid-cols-2">
    <label className="grid gap-1 text-sm">Email<input className="field bg-paper" value={user.email} readOnly /></label><label className="grid gap-1 text-sm">Role<input className="field bg-paper capitalize" value={user.role} readOnly /></label>
    {field('name', 'Name')}{field('image', 'Photo URL')}{field('phone', 'Phone')}
    <label className="grid gap-1 text-sm">District<select className="field" {...register('district')}><option value="">Choose</option>{districts.map((d: string) => <option key={d}>{d}</option>)}</select><span className="text-danger">{errors.district?.message as string}</span></label>
    {field('address', 'Address')}{isOperator && field('farmName', 'Farm name')}
    <button className="btn sm:col-span-2" disabled={isSubmitting}>{isSubmitting ? 'Saving…' : 'Save changes'}</button></form>;
}
export default function Profile() {
  const user = authClient.useSession().data?.user;
  return <><PageHeader title="Profile" text="Keep your contact and delivery details current." />{user && <ProfileForm key={user.id} user={user} />}</>;
}
