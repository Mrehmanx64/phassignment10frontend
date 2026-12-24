'use client';
import { Suspense, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import BatchCard, { Skeletons } from '@/components/BatchCard';
import { Reveal } from '@/components/motion';
import { BatchService } from '@/services/batch';
import { districts } from '@/lib/constants/districts';
import type { Batch, Page } from '@/types';
function Market() {
  const params = useSearchParams(), router = useRouter(), qs = params.toString();
  const [data, setData] = useState<Page<Batch>>(), [failed, setFailed] = useState(false);
  useEffect(() => { let live = true; setData(undefined); setFailed(false); const q = Object.fromEntries(new URLSearchParams(qs));
    BatchService.getBatches({ ...q, page: Number(q.page) || 1 }).then((r) => live && setData(r)).catch(() => live && setFailed(true)); return () => { live = false; }; }, [qs]);
  const set = (key: string, value: string) => { const p = new URLSearchParams(qs); if (value) p.set(key, value); else p.delete(key); if (key !== 'page') p.delete('page'); router.push(`/batches?${p}`, { scroll: key === 'page' }); };
  const select = (key: string, label: string, options: string[][]) => <select aria-label={label} className="field" value={params.get(key) ?? ''} onChange={(e) => set(key, e.target.value)}><option value="">{label}</option>{options.map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select>;
  return <div className="wrap space-y-6 pt-10"><div><h1 className="text-4xl">Harvest batches</h1><p className="text-muted">Reserve from upcoming harvests. {data && `${data.total} results`}</p></div>
    <div className="flex flex-wrap gap-3"><input aria-label="Search" key={params.get('search')} defaultValue={params.get('search') ?? ''} placeholder="Search title or crop, press Enter" className="field w-full md:w-72" onKeyDown={(e) => e.key === 'Enter' && set('search', e.currentTarget.value)} />
      {select('category', 'All categories', ['Fruit', 'Vegetable', 'Rice & Grain', 'Fish', 'Honey & Dairy', 'Spice'].map((c) => [c, c]))}
      {select('district', 'All districts', districts.map((d: string) => [d, d]))}
      {select('sort', 'Newest', [['price-asc', 'Price: low to high'], ['price-desc', 'Price: high to low'], ['harvest', 'Harvest date: soonest']])}
      {qs && <button className="underline" onClick={() => router.push('/batches')}>Clear filters</button>}</div>
    {failed ? <p role="alert">Could not load batches. Reload the page to try again.</p> : !data ? <Skeletons /> : !data.items.length ? <p className="rounded-xl border border-line bg-white p-12 text-center">No harvests match. Clear the filters to see all open batches.</p>
      : <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{data.items.map((b, i) => <Reveal key={b.id} delay={(i % 3) * 0.08} className="h-full"><BatchCard batch={b} /></Reveal>)}</div>}
    {data && data.totalPages > 1 && <div className="flex justify-center gap-2"><button className="btn btn-alt" disabled={data.page === 1} onClick={() => set('page', String(data.page - 1))}>Previous</button>
      {Array.from({ length: data.totalPages }, (_, i) => <button key={i} className={data.page === i + 1 ? 'btn' : 'btn btn-alt'} onClick={() => set('page', String(i + 1))}>{i + 1}</button>)}
      <button className="btn btn-alt" disabled={data.page === data.totalPages} onClick={() => set('page', String(data.page + 1))}>Next</button></div>}
  </div>;
}
export default function BatchesPage() { return <Suspense fallback={<Skeletons />}><Market /></Suspense>; }
