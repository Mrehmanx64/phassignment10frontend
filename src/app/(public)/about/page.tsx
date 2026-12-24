import Link from 'next/link';

const problems = [
  ['Fewer middlemen', 'Produce often passes through three or four hands before reaching the city. Here you buy from the farmer group that grows it.'],
  ['Demand known early', 'Farmers see confirmed pre-orders and get paid before harvest.'],
  ['Traceable food', 'Every batch names its farm, district and expected harvest date.'],
];
const steps = [
  ['Verified farms', 'An admin checks each farmer group before it can post a harvest.'],
  ['Pre-order in kilograms', 'Pick a batch and pay online through SSLCommerz.'],
  ['Harvest and delivery', 'The farm dispatches after harvest. If a harvest is cancelled, paid orders are marked for refund.'],
];

export default function About() {
  return <div className="wrap space-y-14 py-12">
    <section className="max-w-2xl space-y-3"><h2>About KrishiHaat</h2>
      <p className="text-lg text-muted">A pre-order marketplace that connects verified Bangladeshi farmer groups with city buyers before the harvest is picked.</p></section>
    <section className="grid gap-6 md:grid-cols-3">{problems.map(([t, d]) => <div key={t} className="rounded-xl border border-line bg-white p-6"><h3 className="mb-2 text-xl">{t}</h3><p className="text-muted">{d}</p></div>)}</section>
    <section className="space-y-6"><h2>How it works</h2>
      <ol className="grid gap-6 md:grid-cols-3">{steps.map(([t, d], i) => <li key={t} className="border-t-2 border-leaf pt-3"><span className="font-display text-3xl text-harvest">{i + 1}</span><h3>{t}</h3><p className="text-muted">{d}</p></li>)}</ol></section>
    <Link href="/batches" className="btn">Browse Harvests</Link>
  </div>;
}
