import { day } from '@/components/BatchCard';
import { StatusBadge, type Column } from './ui';
import type { Order, Payment } from '@/types';
export const orderStatus = (o: Order) => (o.paymentStatus === 'failed' ? 'failed' : o.status);
export const orderColumns: Column<Order>[] = [
  ['Harvest batch', (o) => <div className="flex items-center gap-3">{o.batchId && <img src={o.batchId.images[0]} alt="" className="size-11 rounded object-cover" />}<div><b>{o.batchId?.title ?? 'Removed batch'}</b><p className="text-muted">{o.batchId?.operatorId?.farmName}</p></div></div>],
  ['Quantity', (o) => `${o.quantityKg} kg`], ['Total', (o) => `৳${o.totalPrice}`], ['Harvest', (o) => (o.batchId ? day(o.batchId.harvestDate) : '')],
  ['Status', (o) => <StatusBadge value={orderStatus(o)} />], ['Payment', (o) => <StatusBadge value={o.paymentStatus} />]];
export const paymentColumns: Column<Payment>[] = [
  ['Batch', (p) => p.orderId?.batchId?.title ?? 'Removed batch'], ['Amount', (p) => `৳${p.amount}`], ['Transaction ID', (p) => <code className="text-xs">{p.transactionId}</code>],
  ['Method', (p) => p.gatewayResponse?.card_type ?? 'Not recorded'], ['Status', (p) => <StatusBadge value={p.status} />], ['Date', (p) => day(p.createdAt)]];
