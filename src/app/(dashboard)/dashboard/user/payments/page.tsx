'use client';
import { useApi, PageHeader, DataTable } from '@/components/dashboard/ui';
import { paymentColumns } from '@/components/dashboard/columns';
import type { Payment } from '@/types';
export default function Payments() {
  const { data, error } = useApi<Payment[]>('/payments/my');
  return <><PageHeader title="Payment History" text="Every transaction on your account." /><DataTable rows={data} error={error} columns={paymentColumns} empty="No payments yet." /></>;
}
