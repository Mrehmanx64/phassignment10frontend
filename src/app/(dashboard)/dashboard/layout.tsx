'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, LayoutDashboard, Package, CreditCard, User, Home, LogOut, Sprout, Users, PlusCircle, type LucideIcon } from 'lucide-react';
import Logo from '@/components/Logo';
import { authClient } from '@/lib/auth/client';
type Item = [string, string, LucideIcon];
const shared: Item[] = [['/dashboard/profile', 'Profile', User], ['/', 'Home', Home]];
const menus: Record<'user' | 'operator' | 'admin', Item[]> = { user: [['/dashboard/user', 'Overview', LayoutDashboard], ['/dashboard/user/orders', 'My Orders', Package], ['/dashboard/user/payments', 'Payment History', CreditCard], ...shared], operator: [['/dashboard/operator', 'Overview', LayoutDashboard], ['/dashboard/operator/add-batch', 'Add Batch', PlusCircle], ['/dashboard/operator/my-batches', 'My Batches', Package], ...shared], admin: [['/dashboard/admin', 'Overview', LayoutDashboard], ['/dashboard/admin/crops', 'Manage Crops', Sprout], ['/dashboard/admin/users', 'Manage Users', Users], ['/dashboard/admin/batches', 'All Batches', Package], ['/dashboard/admin/transactions', 'Transactions', CreditCard], ...shared] };
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { data, isPending } = authClient.useSession(), path = usePathname(), router = useRouter(), [open, setOpen] = useState(false);
  const user = data?.user, role = (user?.role ?? 'user') as keyof typeof menus;
  const allowed = !!user && (path === '/dashboard/profile' || path === `/dashboard/${role}` || path.startsWith(`/dashboard/${role}/`));
  useEffect(() => { if (!isPending && !allowed) router.replace(!user ? `/login?next=${path}` : `/dashboard/${role}`); }, [isPending, allowed, user, role, path, router]);
  // accounts without contact details (for example Google sign-ups) finish onboarding first
  const incomplete = allowed && path !== '/dashboard/profile' && !(user?.phone && user?.district);
  useEffect(() => { if (incomplete) router.replace(`/onboarding?next=${path}`); }, [incomplete, path, router]);
  useEffect(() => setOpen(false), [path]);
  if (!allowed || incomplete) return <div className="grid min-h-screen place-items-center"><div className="size-10 animate-spin rounded-full border-4 border-line border-t-forest" role="status" aria-label="Loading" /></div>;
  return <div className="min-h-screen md:flex">
    {open && <button className="fixed inset-0 z-30 bg-ink/40 md:hidden" aria-label="Close menu" onClick={() => setOpen(false)} />}
    <aside className={`fixed inset-y-0 left-0 z-40 w-64 flex-col border-r border-line bg-white p-4 md:sticky md:top-0 md:flex md:h-screen ${open ? 'flex' : 'hidden'}`}><Logo />
      <nav className="mt-8 flex flex-col gap-1">{menus[role].map(([href, label, Icon]) => <Link key={href} href={href} className={`flex items-center gap-3 rounded-lg px-3 py-2.5 ${path === href ? 'bg-forest text-white' : 'text-muted hover:bg-paper'}`}><Icon size={18} />{label}</Link>)}</nav>
      <button className="mt-auto flex items-center gap-3 px-3 text-danger" onClick={async () => { await authClient.signOut(); location.assign('/'); }}><LogOut size={18} />Logout</button></aside>
    <div className="min-w-0 flex-1"><header className="flex items-center gap-3 border-b border-line bg-white px-4 py-3"><button className="md:hidden" onClick={() => setOpen(true)} aria-label="Open menu"><Menu /></button><span className="flex-1" />
      {user.image ? <img src={user.image} alt="" className="size-9 rounded-full object-cover" /> : <span className="grid size-9 place-items-center rounded-full bg-forest text-white">{user.name[0]}</span>}<div className="text-sm leading-tight"><b>{user.name}</b><p className="capitalize text-muted">{role === 'user' ? 'buyer' : role}</p></div></header>
      <main className="space-y-6 p-4 md:p-8">{children}</main></div></div>;
}
