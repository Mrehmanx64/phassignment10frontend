import Link from 'next/link';
export default function NotFound() {
  return <div className="grid min-h-screen place-content-center justify-items-center gap-4 p-4 text-center">
    <svg width="160" height="100" viewBox="0 0 160 100" fill="none" stroke="#4F8A52" strokeWidth="3" aria-hidden><circle cx="120" cy="25" r="14" stroke="#E9A23B" /><path d="M0 80Q80 55 160 80M0 95Q80 70 160 95M45 72V40m0 10-12-10m12 22 12-10" /></svg>
    <h1 className="text-3xl">Looks like this harvest isn’t here.</h1><Link href="/" className="btn">Back to Home</Link></div>;
}
