'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import { authClient, nextPath } from '@/lib/auth/client';
const schema = z.object({ email: z.email('Enter a valid email'), password: z.string().min(1, 'Enter your password'), rememberMe: z.boolean() });
export default function Login() {
  const [show, setShow] = useState(false);
  const { register, handleSubmit, setValue, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(schema), defaultValues: { email: '', password: '', rememberMe: true } });
  const submit = handleSubmit(async (d) => { const { error } = await authClient.signIn.email(d); if (error) { toast.error(error.message ?? 'Login failed'); return; } toast.success('Welcome back'); location.assign(nextPath()); });
  const demo = process.env.NEXT_PUBLIC_DEMO_LOGIN === 'true';
  return <form onSubmit={submit} className="grid gap-3"><h1 className="text-3xl">Login</h1>
    <input type="email" aria-label="Email" placeholder="Email" className="field" {...register('email')} /><span className="text-sm text-danger">{errors.email?.message}</span>
    <input type={show ? 'text' : 'password'} aria-label="Password" placeholder="Password" className="field" {...register('password')} /><span className="text-sm text-danger">{errors.password?.message}</span>
    <div className="flex justify-between text-sm"><label><input type="checkbox" {...register('rememberMe')} /> Remember me</label><button type="button" onClick={() => setShow(!show)}>{show ? 'Hide' : 'Show'} password</button></div>
    <button className="btn" disabled={isSubmitting}>Login</button>
    <button type="button" className="btn btn-alt" onClick={() => authClient.signIn.social({ provider: 'google', callbackURL: location.origin + nextPath() })}>Continue with Google</button>
    <Link href="/register" className="underline">Create an account</Link>
    {demo && <div className="rounded-lg border border-line bg-white p-3 text-sm"><b>Demo accounts</b>{[['Buyer', 'buyer1', 'buyer123'], ['Operator', 'barind', 'barind123']].map(([label, name, password]) => <button type="button" key={name} className="ml-3 underline" onClick={() => { setValue('email', `${name}@krishihaat.test`); setValue('password', password); }}>{label}</button>)}</div>}</form>;
}
