import Logo from '@/components/Logo';
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return <div className="grid min-h-screen lg:grid-cols-2"><aside className="hidden flex-col justify-end bg-forest bg-cover bg-center p-12 text-white lg:flex" style={{ backgroundImage: 'linear-gradient(transparent, #174C35), url(https://loremflickr.com/900/1200/mango,orchard?lock=9)' }}><h2>From Our Fields to Your Home.</h2></aside>
    <main className="mx-auto w-full max-w-sm space-y-6 self-center p-6"><Logo />{children}</main></div>;
}
