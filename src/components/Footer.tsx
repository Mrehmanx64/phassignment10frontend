import Link from 'next/link';
import Logo from './Logo';
export default function Footer() {
  return <footer className="mt-20 bg-forest py-12 text-white/85"><div className="wrap grid gap-8 md:grid-cols-4">
    <div className="space-y-3"><Logo light /><p>From Our Fields to Your Home.</p></div>
    <div className="flex flex-col gap-2"><b>Explore</b><Link href="/about">About</Link><Link href="/batches">Harvest Batches</Link><Link href="/ai-assistant">AI Assistant</Link></div>
    <div className="flex flex-col gap-2"><b>Crops</b>{['Fruit', 'Rice & Grain', 'Vegetable', 'Fish', 'Honey & Dairy'].map((c) => <Link key={c} href={`/batches?category=${encodeURIComponent(c)}`}>{c}</Link>)}</div>
    <div className="flex flex-col gap-2"><b>Contact</b><span>hello@krishihaat.com</span><span>+880 1700-000000</span><span>Shaheb Bazar, Rajshahi</span><div className="flex gap-4"><a href="https://x.com" aria-label="X">𝕏</a><a href="https://facebook.com">Facebook</a></div></div>
  </div><p className="wrap mt-8 text-sm">© {new Date().getFullYear()} KrishiHaat</p></footer>;
}
