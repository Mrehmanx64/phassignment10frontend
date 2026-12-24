'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import type { Batch } from '@/types';
export const day = (d: string) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
export default function BatchCard({ batch: b }: { batch: Batch }) {
  return <motion.article whileHover={{ y: -4 }} className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-white transition-shadow hover:shadow-lg">
    <div className="relative overflow-hidden"><img src={b.image} alt={b.cropName} className="aspect-[4/3] w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105" />
      {!b.availableKg && <span className="absolute left-3 top-3 rounded bg-danger px-2 py-1 text-sm font-semibold text-white">Sold Out</span>}</div>
    <div className="flex flex-1 flex-col gap-2 p-4"><p className="text-sm text-leaf">{b.cropName}, {b.category}</p><h3 className="line-clamp-1 text-lg">{b.title}</h3>
      <p className="text-sm text-muted">{b.farmName}<br />{b.district}. Harvest {day(b.harvestDate)}</p>
      <progress className="mt-auto h-1.5 w-full accent-leaf" value={b.availableKg} max={b.totalKg} aria-label="Kg still available" />
      <p className="flex justify-between border-t border-dashed border-line pt-3"><b>৳{b.pricePerKg}/kg</b><span className="text-muted">{b.availableKg} kg left</span></p>
      <Link href={`/batches/${b.id}`} className="btn">View Details</Link></div></motion.article>;
}
export const Skeletons = ({ n = 6 }) => <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{Array.from({ length: n }, (_, i) => <div key={i} className="h-96 animate-pulse rounded-xl bg-line" />)}</div>;
