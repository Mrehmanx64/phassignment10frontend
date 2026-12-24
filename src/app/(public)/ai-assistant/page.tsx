'use client';
import Link from 'next/link';
import { useState } from 'react';
import { toast } from 'sonner';
import { api } from '@/lib/api/client';
import { authClient } from '@/lib/auth/client';

export default function AssistantPage() {
  const { data, isPending } = authClient.useSession();
  const [message, setMessage] = useState('');
  const [reply, setReply] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const role = (data?.user as { role?: string } | undefined)?.role;

  async function ask(e: React.FormEvent) {
    e.preventDefault();
    if (!message.trim()) return;
    setBusy(true);
    setError('');
    setReply('');
    try {
      const res = await api<{ data: { reply: string } }>('/ai/chat', { message: message.trim() });
      setReply(res.data.reply);
    } catch (err) {
      const text = err instanceof Error ? err.message : 'The assistant is unavailable';
      setError(text);
      toast.error(text);
    } finally {
      setBusy(false);
    }
  }

  return <div className="wrap max-w-3xl space-y-6 py-12">
    <div className="space-y-2">
      <h2>Harvest Assistant</h2>
      <p className="text-muted">Ask about open batches, for example: “I need 10 kg of good mango this month.”</p>
    </div>
    {isPending ? <div className="h-40 animate-pulse rounded-xl bg-line" />
      : !data ? <p>Please <Link href="/login?next=/ai-assistant" className="text-forest underline">log in as a buyer</Link> to use the assistant.</p>
      : role !== 'user' ? <p>Only buyers can use the Harvest Assistant.</p>
      : <form onSubmit={ask} className="space-y-3">
          <textarea className="field w-full" rows={4} maxLength={500} value={message} onChange={(e) => setMessage(e.target.value)} aria-label="Your question" />
          <button className="btn" disabled={busy || !message.trim()}>{busy ? 'Thinking…' : 'Ask'}</button>
        </form>}
    {error && <p role="alert" className="text-danger">{error}</p>}
    {reply && <div className="whitespace-pre-wrap rounded-xl border border-line bg-white p-5">{reply}</div>}
  </div>;
}
