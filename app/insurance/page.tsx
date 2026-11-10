import Link from 'next/link';
import { InsuranceCard } from '@/components/insurance';
import { Badge, SectionHeader } from '@/components/shared';
import { insuranceProviders, insuranceSchemes } from '@/data/insuranceData';

const educationalHighlights = [
  {
    title: 'What is this scheme?',
    text: 'Insurance is a financial safety net that helps protect your income, savings, and future goals when unexpected events occur.',
  },
  {
    title: 'How to choose wisely',
    text: 'Start by matching the policy to your real risk—health, family protection, asset security, or retirement income.',
  },
  {
    title: 'How to compare options',
    text: 'Review premiums, waiting periods, coverage limits, exclusions, and how the policy fits into your overall financial plan.',
  },
];

export default function InsurancePage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <section className="rounded-[32px] bg-[radial-gradient(circle_at_top_left,_rgba(100,181,246,0.28),_transparent_40%),linear-gradient(135deg,#f3f9ff_0%,#edf7ff_35%,#ffffff_100%)] p-6 shadow-[0_12px_40px_rgba(33,150,210,0.08)] sm:p-8 lg:p-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">Insurance essentials</p>
            <h1 className="text-4xl font-bold tracking-tight text-[var(--text)] sm:text-5xl">Explore Insurance</h1>
            <p className="mt-4 text-lg leading-8 text-[var(--muted)]">
              Learn how insurance plans help manage risk, protect your family, and support long-term financial confidence.
            </p>
          </div>
          <Link href="/newsletter" className="inline-flex items-center justify-center rounded-xl border border-[var(--border)] bg-white px-5 py-3 text-sm font-semibold text-[var(--text)] transition hover:border-[var(--primary)] hover:text-[var(--primary)]">
            See market insights
          </Link>
        </div>
      </section>

      <section className="mt-12">
        <SectionHeader
          eyebrow="Providers"
          title="Insurance providers"
          description="Trusted providers offering plans for protection, savings, and life-stage planning."
        />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {insuranceProviders.map((provider) => (
            <div key={provider} className="rounded-2xl border border-[var(--border)] bg-white p-5 shadow-sm">
              <div className="mb-3 flex items-center justify-between">
                <Badge tone="neutral">Provider</Badge>
                <span className="text-xs uppercase tracking-[0.12em] text-[var(--muted)]">Rated 4.8/5</span>
              </div>
              <h3 className="text-xl font-semibold text-[var(--text)]">{provider}</h3>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                Flexible coverage options, digital support, and beginner-friendly guidance.
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <SectionHeader
          eyebrow="Plans"
          title="Insurance schemes"
          description="Compare common protection options designed to fit different life goals and financial needs."
        />
        <div className="grid gap-6 xl:grid-cols-2">
          {insuranceSchemes.map((scheme) => (
            <InsuranceCard key={scheme.id} scheme={scheme} />
          ))}
        </div>
      </section>

      <section className="mt-16 rounded-3xl border border-[var(--border)] bg-white p-6 shadow-[0_8px_30px_rgba(15,23,42,0.06)] md:p-8">
        <SectionHeader
          eyebrow="Education"
          title="What is this scheme?"
          description="Simple explanations of what each insurance type is designed to protect."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {educationalHighlights.map((item) => (
            <div key={item.title} className="rounded-2xl bg-[var(--background)] p-5 ring-1 ring-[var(--border)]">
              <h3 className="text-xl font-semibold text-[var(--text)]">{item.title}</h3>
              <p className="mt-3 text-base leading-7 text-[var(--muted)]">{item.text}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
