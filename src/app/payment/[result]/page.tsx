'use client';
import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { notFound, useParams, useSearchParams } from 'next/navigation';
import { api } from '@/lib/api/client';
function Result() {
  const { result } = useParams<{ result: string }>(), q = useSearchParams(), [order, setOrder] = useState<any>();
  const tran = q.get('tranId'), batch = q.get('batchId');
  useEffect(() => { if (tran) api('/orders/my').then((r) => setOrder(r.data.find((o: any) => o._id === tran.split('-')[0]))).catch(() => {}); }, [tran]);
  if (!['success', 'fail', 'cancel'].includes(result)) notFound();
  const ok = result === 'success', soldOut = q.get('soldOut');
  return <main className="grid min-h-screen place-content-center justify-items-center gap-4 p-6 text-center">
    <span className={`grid size-20 place-items-center rounded-full text-4xl text-white ${ok && !soldOut ? 'bg-leaf' : 'bg-harvest'}`}>{ok ? (soldOut ? '!' : '✓') : '✕'}</span>
    <h1 className="text-3xl">{soldOut ? 'Sold out: refund pending' : ok ? 'Payment confirmed' : result === 'fail' ? 'Payment failed' : 'Payment cancelled'}</h1>
    <p className="text-muted">{soldOut ? 'The last kilograms went before your payment finished.' : ok ? 'Your harvest is reserved.' : 'The order was not completed. You can place it again.'}</p>
    {order && <p>{order.batchId?.title}<br />{order.quantityKg} kg, ৳{order.totalPrice}<br />Transaction {tran}</p>}
    <Link className="btn" href={ok ? '/dashboard/user/orders' : batch ? `/batches/${batch}` : '/batches'}>{ok ? 'Go to My Orders' : 'Return to batch'}</Link></main>;
}
export default function PaymentPage() { return <Suspense><Result /></Suspense>; }
