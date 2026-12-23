import Link from 'next/link';
export default function Logo({ light }: { light?: boolean }) {
  return <Link href="/" className={`flex items-center gap-2 font-display text-xl font-extrabold ${light ? 'text-white' : 'text-forest'}`}>
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M16 15C16 8 20 4 27 4c0 7-4 11-11 11ZM16 15c0-4-3-7-8-7 0 5 3 7 8 7Z" /><path d="M5 18h22l-3 10H8Z" stroke="#E9A23B" /><path d="M11 22h10" /></svg>KrishiHaat</Link>;
}
