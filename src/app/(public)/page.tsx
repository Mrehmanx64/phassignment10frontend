'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import { Sprout, Scale, Sun, ShieldCheck, BadgeCheck } from 'lucide-react';
import BatchCard, { Skeletons } from '@/components/BatchCard';
import { Reveal } from '@/components/motion';
import { BatchService } from '@/services/batch';
import type { Batch } from '@/types';
const trust = [[Sprout, 'Direct from farmers', 'Buy from the group that grows it.'], [Scale, 'Transparent pricing', 'One price per kg, delivery shown.'], [Sun, 'Fresh seasonal produce', 'Picked after you reserve.'], [ShieldCheck, 'Secure pre-orders', 'Verified farms and online payment.']] as const;
export default function Home() {
  const [list, setList] = useState<Batch[]>();
  useEffect(() => { BatchService.getBatches({ limit: 6, available: true }).then((r) => setList(r.items)).catch(() => setList([])); }, []);
  return <MotionConfig reducedMotion="user"><div className="space-y-20">
    <section className="wrap grid items-center gap-10 pt-12 lg:grid-cols-[1fr_1.1fr]">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-5"><p className="font-medium text-leaf">Direct from Bangladeshi farms</p>
        <h1 className="text-4xl leading-tight md:text-5xl">Pre-order This Season’s Harvest, Straight From the Farmer.</h1>
        <p className="text-lg text-muted">Reserve mangoes, rice, honey and more before harvest. The farm packs your order and sends it home.</p>
        <div className="flex flex-wrap gap-3"><Link href="/batches" className="btn">Explore Harvests</Link><Link href="/register" className="btn btn-alt">Sell Your Harvest</Link></div></motion.div>
      <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="relative"><img src="/images/mango2.jpg" alt="Ripe mangoes" className="aspect-[5/4] w-full rounded-tl-[6rem] rounded-br-[6rem] object-cover" />
        <div className="drift absolute -bottom-4 left-4 rounded-lg border-l-4 border-harvest bg-white p-4 shadow-lg"><b>Himsagar Mango</b><p className="text-sm text-muted">Rajshahi, ৳120/kg</p></div></motion.div></section>
    <section className="wrap grid gap-6 border-y border-line py-8 sm:grid-cols-2 lg:grid-cols-4">{trust.map(([Icon, t, d]) => <div key={t} className="flex gap-3"><Icon className="shrink-0 text-harvest" /><div><b>{t}</b><p className="text-sm text-muted">{d}</p></div></div>)}</section>
    <Reveal><section className="wrap space-y-6"><div className="flex items-end justify-between"><h2>Latest harvests</h2><Link href="/batches" className="text-forest underline">View All Harvests</Link></div>
      {list ? <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{list.map((b, i) => <Reveal key={b.id} delay={(i % 3) * 0.1} className="h-full"><BatchCard batch={b} /></Reveal>)}</div> : <Skeletons />}</section></Reveal>
    <Reveal><section className="wrap space-y-6"><h2>How KrishiHaat works</h2><ol className="grid gap-6 md:grid-cols-4">{['Choose Your Harvest', 'Pre-order in Kilograms', 'Pay Securely', 'Receive Fresh Produce'].map((s, i) => <li key={s}><Reveal delay={i * 0.15} className="border-t-2 border-leaf pt-3"><span className="font-display text-3xl text-harvest">{i + 1}</span><h3>{s}</h3></Reveal></li>)}</ol></section></Reveal>
    <Reveal><section className="wrap space-y-6"><h2>Crops in season</h2><div className="grid grid-cols-2 gap-4 lg:grid-cols-3">{[['Mango', 'Fruit', 'mango'], ['Lychee', 'Fruit', 'lychee'], ['Rice & Grain', 'Rice & Grain', 'rice and grain'], ['Vegetables', 'Vegetable', 'vegetables'], ['Fish', 'Fish', 'fish'], ['Honey & Dairy', 'Honey & Dairy', 'honey and dairy']].map(([name, c, file]) =>
      <Link key={name} href={`/batches?category=${encodeURIComponent(c)}`} className="group relative overflow-hidden rounded-xl"><img src={`/images/${file}.jpg`} alt={name} className="aspect-[4/3] w-full object-cover transition group-hover:scale-105" /><span className="absolute inset-x-0 bottom-0 bg-forest/85 p-3 font-semibold text-white">{name}</span></Link>)}</div></section></Reveal>
    <Reveal><section className="wrap space-y-6"><h2>Why KrishiHaat?</h2><div className="grid gap-6 md:grid-cols-2">{[['For buyers', 'Direct sourcing', 'Transparent prices', 'Traceable farms', 'Fresh seasonal products'], ['For farmers', 'Predictable demand', 'Better selling opportunities', 'Direct customer access', 'Less dependence on middlemen']].map(([t, ...l]) => <div key={t} className="rounded-xl border border-line bg-white p-6"><h3 className="mb-3 text-xl">{t}</h3><ul className="list-disc space-y-2 pl-5 marker:text-harvest">{l.map((x) => <li key={x}>{x}</li>)}</ul></div>)}</div></section></Reveal>
    <Reveal><section className="wrap grid items-center gap-8 md:grid-cols-2"><img src="/images/vegetables2.jpg" alt="Freshly picked vegetables" className="aspect-[4/3] w-full rounded-xl object-cover" /><div className="space-y-3"><h2>Barind Mango Growers</h2><p className="flex items-center gap-2 text-leaf"><BadgeCheck />Verified farm, Rajshahi</p><p className="text-muted">A demo farmer group of neighbouring orchard families who sort and pack their mangoes together.</p></div></section></Reveal>
    <Reveal><section className="wrap"><div className="space-y-5 rounded-2xl bg-forest p-10 text-center text-white"><h2>Your Next Harvest Is Already Growing.</h2><div className="flex flex-wrap justify-center gap-3"><Link href="/batches" className="btn bg-harvest text-ink">Browse Harvests</Link><Link href="/register" className="btn bg-white text-forest hover:text-white">Join as a Farmer</Link></div></div></section></Reveal>
  </div></MotionConfig>;
}
