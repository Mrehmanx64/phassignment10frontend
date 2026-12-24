import { day } from '@/components/BatchCard';
import { StatusBadge, type Column } from './ui';
import type { Order, Payment } from '@/types';
export const orderStatus = (o: Order) => o.status;
export const orderColumns: Column<Order>[] = [
  ['Harvest batch', (o) => <div className="flex items-center gap-3">{o.image && <img src={o.image} alt="" className="size-11 rounded object-cover" />}<div><b>{o.batchTitle}</b><p className="text-muted">{o.farmName}</p></div></div>],
  ['Quantity', (o) => `${o.quantityKg} kg`], ['Total', (o) => `৳${o.totalAmount}`], ['Harvest', (o) => day(o.harvestDate)],
  ['Status', (o) => <StatusBadge value={orderStatus(o)} />], ['Payment', (o) => <StatusBadge value={o.paymentStatus} />]];
export const paymentColumns: Column<Payment>[] = [
  ['Batch', (p) => p.batchId?.title ?? p.cropName], ['Amount', (p) => `৳${p.amount}`], ['Transaction ID', (p) => <code className="text-xs">{p.tranId}</code>],
  ['Method', (p) => p.cardType ?? 'Not recorded'], ['Status', (p) => <StatusBadge value={p.status} />], ['Date', (p) => day(p.createdAt)]];
