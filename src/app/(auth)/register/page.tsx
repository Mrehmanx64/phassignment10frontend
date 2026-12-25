'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import { authClient } from '@/lib/auth/client';
import { districts } from '@/lib/constants/districts';
const schema = z.object({ name: z.string().min(2, 'Enter your name'), email: z.email('Enter a valid email'),
  password: z.string().min(6, 'At least 6 characters').regex(/[A-Z]/, 'Add an uppercase letter').regex(/[a-z]/, 'Add a lowercase letter'),
  phone: z.string().min(8, 'Enter a phone number'), district: z.string().min(1, 'Choose a district'), role: z.enum(['user', 'operator']), farmName: z.string() })
  .refine((d) => d.role === 'user' || d.farmName.trim(), { path: ['farmName'], message: 'Enter your farm name' });
export default function Register() {
  const [show, setShow] = useState(false);
  const { register, handleSubmit, control, formState: { errors: e, isSubmitting } } = useForm({ resolver: zodResolver(schema), defaultValues: { name: '', email: '', password: '', phone: '', district: '', role: 'user' as const, farmName: '' } });
  const role = useWatch({ control, name: 'role' });
  const submit = handleSubmit(async (d) => { const { error } = await authClient.signUp.email(d); if (error) { toast.error(error.message ?? 'Registration failed'); return; } toast.success('Account created'); location.assign('/'); });
  const input = (n: 'name' | 'email' | 'password' | 'phone' | 'farmName', label: string, type = 'text') => <><input type={type} aria-label={label} placeholder={label} className="field" {...register(n)} />{e[n] && <span className="text-sm text-danger">{e[n]?.message}</span>}</>;
  return <form onSubmit={submit} className="grid gap-3"><h1 className="text-3xl">Register</h1>
    {input('name', 'Full name')}{input('email', 'Email', 'email')}{input('password', 'Password', show ? 'text' : 'password')}
    <button type="button" className="justify-self-end text-sm" onClick={() => setShow(!show)}>{show ? 'Hide' : 'Show'} password</button>{input('phone', 'Phone', 'tel')}
    <select aria-label="District" className="field" {...register('district')}><option value="">District</option>{districts.map((d: string) => <option key={d}>{d}</option>)}</select><span className="text-sm text-danger">{e.district?.message}</span>
    <select aria-label="Account type" className="field" {...register('role')}><option value="user">User (Buyer)</option><option value="operator">Operator (Farmer Group)</option></select>
    {role === 'operator' && input('farmName', 'Farm / Group name')}
    <button className="btn" disabled={isSubmitting}>Register</button><button type="button" className="btn btn-alt" onClick={() => authClient.signIn.social({ provider: 'google', callbackURL: `${location.origin}/dashboard` })}>Sign up with Google</button>
    <p className="text-sm text-muted">Google sign-up creates a buyer account. Farmer groups, please use the form.</p><Link href="/login" className="underline">Have an account? Login</Link></form>;
}
