import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Button } from '@/components/shared';
import { newsletterItems } from '@/data/newsletterData';

export default async function NewsletterDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = newsletterItems.find((entry) => entry.id === id);

  if (!item) {
    notFound();
  }

  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Link href="/newsletter">
          <Button className="bg-white text-[var(--text)] ring-1 ring-[var(--border)] hover:bg-slate-50 hover:text-[var(--text)]">
            ← Back to newsletter
          </Button>
        </Link>
        <span className="rounded-full bg-[var(--primary-soft)] px-3 py-1 text-sm font-medium text-[var(--primary)]">
          {item.category}
        </span>
      </div>

      <article className="rounded-3xl border border-[var(--border)] bg-white p-6 shadow-[0_8px_30px_rgba(15,23,42,0.06)] md:p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--primary)]">
          {new Date(item.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
        </p>
        <h1 className="mt-4 text-3xl font-bold text-[var(--text)] md:text-5xl">{item.title}</h1>
        <p className="mt-5 text-lg leading-8 text-[var(--muted)]">{item.summary}</p>

        <div className="mt-8 space-y-5 border-t border-[var(--border)] pt-6">
          {item.content.map((paragraph) => (
            <p key={paragraph} className="text-base leading-8 text-[var(--muted)]">
              {paragraph}
            </p>
          ))}
        </div>
      </article>
    </main>
  );
}
