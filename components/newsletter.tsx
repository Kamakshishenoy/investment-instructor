import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import type { NewsletterItem } from '@/data/newsletterData';
import { Badge, Button } from './shared';

export function NewsletterCard({ item }: { item: NewsletterItem }) {
  return (
    <article className="flex h-full flex-col rounded-3xl border border-[var(--border)] bg-white p-6 shadow-[0_8px_30px_rgba(15,23,42,0.06)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_38px_rgba(15,23,42,0.12)]">
      <div className="flex items-center justify-between gap-3">
        <Badge>{item.category}</Badge>
        <span className="text-sm text-[var(--muted)]">{new Date(item.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
      </div>
      <h3 className="mt-4 text-2xl font-bold text-[var(--text)]">{item.title}</h3>
      <p className="mt-3 flex-1 text-base leading-7 text-[var(--muted)]">{item.description}</p>
      <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-4">
        <span className="text-sm font-medium text-[var(--primary)]">Insight brief</span>
        <Link href={`/newsletter/${item.id}`}>
          <Button className="px-4 py-2.5 text-xs sm:text-sm">Read More</Button>
        </Link>
      </div>
    </article>
  );
}

export function NewsletterCategory({
  category,
  active,
  onClick,
}: {
  category: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
        active
          ? 'bg-[var(--primary)] text-white shadow-sm'
          : 'bg-white text-[var(--text)] ring-1 ring-[var(--border)] hover:bg-slate-50'
      }`}
    >
      {category}
    </button>
  );
}

export function NewsletterSubscription({
  onSubscribe,
}: {
  onSubscribe: (email: string) => Promise<{ success: boolean; message: string }>;
}) {
  return (
    <div className="rounded-3xl border border-[var(--border)] bg-white p-6 shadow-[0_8px_30px_rgba(15,23,42,0.06)] md:p-8">
      <h3 className="text-2xl font-bold text-[var(--text)]">Stay informed</h3>
      <p className="mt-2 text-base text-[var(--muted)]">Weekly practical insights to strengthen your money habits.</p>
      <SubscriptionForm onSubscribe={onSubscribe} />
    </div>
  );
}

function SubscriptionForm({
  onSubscribe,
}: {
  onSubscribe: (email: string) => Promise<{ success: boolean; message: string }>;
}) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<{ type: 'idle' | 'success' | 'error'; message: string }>({
    type: 'idle',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();

    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus({ type: 'error', message: 'Please enter a valid email address.' });
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await onSubscribe(trimmed);
      setStatus({ type: res.success ? 'success' : 'error', message: res.message });
      if (res.success) setEmail('');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
      <label className="block text-sm font-medium text-[var(--text)]">
        Email address
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com"
          className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-base text-[var(--text)] outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/20"
          aria-label="Email address"
        />
      </label>

      {status.type !== 'idle' ? (
        <p
          className={`rounded-xl px-3 py-2 text-sm ${
            status.type === 'success'
              ? 'border border-green-200 bg-green-50 text-green-700'
              : 'border border-red-200 bg-red-50 text-red-700'
          }`}
        >
          {status.message}
        </p>
      ) : null}

      <Button type="submit" className="w-full md:w-auto" disabled={isSubmitting}>
        {isSubmitting ? 'Subscribing…' : 'Subscribe'}
      </Button>
    </form>
  );
}
