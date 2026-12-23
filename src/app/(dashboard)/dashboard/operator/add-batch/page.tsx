'use client';
import { useRouter } from 'next/navigation';
import { PageHeader } from '@/components/dashboard/ui';
import BatchForm from '@/components/dashboard/BatchForm';
import Verification from '@/components/dashboard/Verification';
import { authClient } from '@/lib/auth/client';
export default function AddBatch() {
  const router = useRouter(), user = authClient.useSession().data?.user as any;
  if (!user) return null;
  return <><PageHeader title="Add Batch" text="Publish an upcoming harvest." />{!user.isVerified ? <Verification /> : <div className="max-w-3xl space-y-4 rounded-xl border border-line bg-white p-6">
    <p className="rounded-lg bg-paper p-3 text-sm">{user.name}, {user.email}, {user.farmName}</p><BatchForm done={() => router.push('/dashboard/operator/my-batches')} /></div>}</>;
}
