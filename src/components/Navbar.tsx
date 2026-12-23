'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';
export default function Navbar() {
  const path = usePathname(), [open, setOpen] = useState(false);
  return <header className="sticky top-0 z-30 border-b border-line bg-white">
    <nav className="wrap flex flex-wrap items-center justify-between py-3"><Logo />
      <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>{open ? <X /> : <Menu />}</button>
      <ul className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-4 pt-4 md:flex md:w-auto md:flex-row md:items-center md:gap-7 md:pt-0`}>
        {[['/', 'Home'], ['/batches', 'Harvest Batches'], ['/ai-assistant', 'AI Assistant'], ['/about', 'About'], ['/login', 'Login']].map(([href, label]) =>
          <li key={href}><Link href={href} onClick={() => setOpen(false)} className={(href === '/' ? path === '/' : path.startsWith(href)) ? 'border-b-2 border-harvest font-semibold text-forest' : 'text-muted hover:text-forest'}>{label}</Link></li>)}
        <li><Link href="/register" className="btn">Register</Link></li></ul></nav></header>;
}
