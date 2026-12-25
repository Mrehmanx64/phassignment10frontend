'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Sprout } from 'lucide-react';
import { api } from '@/lib/api/client';
import { authClient } from '@/lib/auth/client';

type Message = { from: 'bot' | 'me'; text: string; failed?: boolean };
const greeting: Message = { from: 'bot', text: 'Assalamu alaikum! I’m your Harvest Assistant. Ask me what is open for pre-order, what a kilo costs, or how much you can order.' };
const starters = ['Which harvests are open now?', 'I need 10 kg of good mango', 'What is the cheapest rice available?', 'When is the next lychee harvest?'];

export default function AssistantPage() {
  const { data, isPending } = authClient.useSession();
  const [messages, setMessages] = useState<Message[]>([greeting]);
  const [draft, setDraft] = useState('');
  const [busy, setBusy] = useState(false);
  const list = useRef<HTMLDivElement>(null);
  const role = (data?.user as { role?: string } | undefined)?.role;
  const canChat = role === 'user';

  useEffect(() => { list.current?.scrollTo({ top: list.current.scrollHeight, behavior: 'smooth' }); }, [messages, busy]);

  async function send(text: string) {
    const message = text.trim();
    if (!message || busy || !canChat) return;
    setDraft('');
    setBusy(true);
    setMessages((m) => [...m, { from: 'me', text: message }]);
    try {
      const res = await api<{ data: { reply: string } }>('/ai/chat', { message });
      setMessages((m) => [...m, { from: 'bot', text: res.data.reply }]);
    } catch (err) {
      setMessages((m) => [...m, { from: 'bot', failed: true, text: err instanceof Error ? err.message : 'The assistant is unavailable' }]);
    } finally {
      setBusy(false);
    }
  }

  return <div className="wrap max-w-3xl py-8">
    <section className="flex h-[70vh] min-h-[28rem] flex-col overflow-hidden rounded-2xl border border-line bg-white">
      <header className="flex items-center gap-3 bg-forest px-4 py-3 text-white">
        <span className="grid size-10 place-items-center rounded-full bg-white/15"><Sprout size={20} /></span>
        <div><h1 className="text-lg text-white">Harvest Assistant</h1><p className="text-sm text-white/80">Answers from the batches on KrishiHaat</p></div>
      </header>
      <div ref={list} role="log" aria-live="polite" className="flex-1 space-y-3 overflow-y-auto bg-paper p-4">
        {messages.map((m, i) => <motion.p key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
          className={`w-fit max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 ${m.from === 'me' ? 'ml-auto rounded-br-sm bg-forest text-white' : `rounded-bl-sm border border-line bg-white ${m.failed ? 'text-danger' : ''}`}`}>{m.text}</motion.p>)}
        {busy && <p className="flex w-fit gap-1 rounded-2xl border border-line bg-white px-4 py-3.5" aria-label="Thinking">{[0, 150, 300].map((d) => <span key={d} className="size-2 animate-bounce rounded-full bg-leaf" style={{ animationDelay: `${d}ms` }} />)}</p>}
        {canChat && messages.length === 1 && <div className="flex flex-wrap gap-2 pt-1">{starters.map((s) => <button key={s} type="button" onClick={() => send(s)} className="rounded-full border border-leaf bg-white px-3 py-1.5 text-sm text-forest hover:bg-forest hover:text-white">{s}</button>)}</div>}
      </div>
      <div className="border-t border-line p-3">
        {isPending ? <div className="h-11 animate-pulse rounded-lg bg-line" />
          : !data ? <p className="text-center text-sm"><Link href="/login?next=/ai-assistant" className="font-medium text-forest underline">Log in as a buyer</Link> to start chatting.</p>
          : !canChat ? <p className="text-center text-sm text-muted">Only buyers can chat with the Harvest Assistant.</p>
          : <form onSubmit={(e) => { e.preventDefault(); send(draft); }} className="flex gap-2">
              <input className="field min-w-0 flex-1" maxLength={500} value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Ask about a harvest…" aria-label="Your message" />
              <button className="btn" disabled={busy || !draft.trim()} aria-label="Send"><Send size={18} /></button>
            </form>}
      </div>
    </section>
  </div>;
}
