'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';
import { toast } from 'sonner';
import { authClient } from '@/lib/auth/client';
export default function Navbar() {
  const path = usePathname(), [open, setOpen] = useState(false);
  const user = authClient.useSession().data?.user;
  return <header className="sticky top-0 z-30 border-b border-line bg-white">
    <nav className="wrap flex flex-wrap items-center justify-between py-3"><Logo />
      <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>{open ? <X /> : <Menu />}</button>
      <ul className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-4 pt-4 md:flex md:w-auto md:flex-row md:items-center md:gap-7 md:pt-0`}>
        {[['/', 'Home'], ['/batches', 'Harvest Batches'], ['/ai-assistant', 'AI Assistant'], ['/about', 'About']].map(([href, label]) =>
          <li key={href}><Link href={href} onClick={() => setOpen(false)} className={(href === '/' ? path === '/' : path.startsWith(href)) ? 'border-b-2 border-harvest font-semibold text-forest' : 'text-muted hover:text-forest'}>{label}</Link></li>)}
        {user ? <li><details key={path} className="relative"><summary className="flex cursor-pointer list-none" aria-label="Account menu">{user.image ? <img src={user.image} alt="" className="size-9 rounded-full object-cover" /> : <span className="grid size-9 place-items-center rounded-full bg-forest text-white">{user.name[0]}</span>}</summary>
          <div className="right-0 z-10 mt-2 flex w-52 flex-col gap-3 rounded-lg border border-line bg-white p-4 shadow-lg md:absolute"><div className="border-b border-line pb-3"><p className="font-semibold">{user.name}</p><span className="rounded bg-harvest/20 px-2 text-xs capitalize">{user.role === 'user' ? 'buyer' : user.role}</span></div><Link href="/dashboard">Dashboard</Link><Link href="/dashboard/profile">Profile</Link>
            <button className="text-left text-danger" onClick={async () => { await authClient.signOut(); toast.success('Logged out'); }}>Logout</button></div></details></li>
          : <><li><Link href="/login">Login</Link></li><li><Link href="/register" className="btn">Register</Link></li></>}</ul></nav></header>;
}
