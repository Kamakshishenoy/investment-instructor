'use client';

import { useMemo, useState } from 'react';
import { NewsletterCard, NewsletterCategory, NewsletterSubscription } from '@/components/newsletter';
import { SectionHeader } from '@/components/shared';
import { newsletterCategories, newsletterItems } from '@/data/newsletterData';

export default function NewsletterPage() {
  const [selectedCategory, setSelectedCategory] = useState<(typeof newsletterCategories)[number]>('All');
  const filteredItems = useMemo(
    () =>
      selectedCategory === 'All'
        ? newsletterItems
        : newsletterItems.filter((item) => item.category === selectedCategory),
    [selectedCategory]
  );

  const handleSubscribe = async (email: string) => {
    const response = await fetch('/api/newsletter/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });

    const result = (await response.json()) as { success: boolean; message: string };

    if (!response.ok) {
      return { success: false, message: result.message || 'Unable to subscribe.' };
    }

    return { success: true, message: result.message || 'Subscription successful.' };
  };

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <section className="rounded-[32px] border border-[var(--border)] bg-[radial-gradient(circle_at_top_left,_rgba(33,150,210,0.12),_transparent_30%),linear-gradient(135deg,_#f8fbff_0%,_#eef7ff_40%,_#ffffff_100%)] p-6 shadow-[0_12px_40px_rgba(33,150,210,0.08)] sm:p-8 lg:p-12">
        <div className="max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">Financial literacy</p>
          <h1 className="text-4xl font-bold tracking-tight text-[var(--text)] sm:text-5xl">Investment Insights</h1>
          <p className="mt-4 text-lg leading-8 text-[var(--muted)]">
            Practical lessons, market notes, and beginner-friendly guidance to help you build lasting confidence with money.
          </p>
        </div>
      </section>

      <section className="mt-12">
        <SectionHeader
          eyebrow="Browse"
          title="Newsletter categories"
          description="Choose a topic to explore the latest education and decision-making insights."
        />
        <div className="flex flex-wrap gap-3">
          {newsletterCategories.map((category) => (
            <NewsletterCategory
              key={category}
              category={category}
              active={selectedCategory === category}
              onClick={() => setSelectedCategory(category)}
            />
          ))}
        </div>
      </section>

      <section className="mt-12 grid gap-6 xl:grid-cols-[1.6fr_0.8fr]">
        <div>
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-[var(--text)]">Latest releases</h2>
            <span className="text-sm text-[var(--muted)]">{filteredItems.length} articles</span>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {filteredItems.map((item) => (
              <NewsletterCard key={item.id} item={item} />
            ))}
          </div>
        </div>

        <div className="xl:pt-12">
          <NewsletterSubscription onSubscribe={handleSubscribe} />
        </div>
      </section>
    </main>
  );
}
