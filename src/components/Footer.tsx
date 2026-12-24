import Link from 'next/link';
import Logo from './Logo';
export default function Footer() {
  return <footer className="mt-20 bg-forest py-12 text-white/85"><div className="wrap grid gap-8 md:grid-cols-4">
    <div className="space-y-3"><Logo light /><p>From Our Fields to Your Home.</p></div>
    <div className="flex flex-col gap-2"><b>Explore</b><Link href="/about">About</Link><Link href="/batches">Harvest Batches</Link><Link href="/ai-assistant">AI Assistant</Link></div>
    <div className="flex flex-col gap-2"><b>Crops</b>{['Fruit', 'Rice & Grain', 'Vegetable', 'Fish', 'Honey & Dairy'].map((c) => <Link key={c} href={`/batches?category=${encodeURIComponent(c)}`}>{c}</Link>)}</div>
    <div className="flex flex-col gap-2"><b>Contact</b><span>hello@krishihaat.com</span><span>+880 1700-000000</span><span>Shaheb Bazar, Rajshahi</span><div className="flex gap-4"><a href="https://x.com" aria-label="X"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden><path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23ZM17.08 19.77h1.83L7.08 4.13H5.12Z" /></svg></a><a href="https://facebook.com">Facebook</a></div></div>
  </div><p className="wrap mt-10 border-t border-white/20 pt-6 text-sm">© {new Date().getFullYear()} KrishiHaat</p></footer>;
}
