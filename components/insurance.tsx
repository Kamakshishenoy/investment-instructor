import Link from 'next/link';
import type { InsuranceScheme } from '@/data/insuranceData';
import { Badge, Button } from './shared';

export function InsuranceCard({ scheme }: { scheme: InsuranceScheme }) {
  return (
    <article className="group rounded-2xl border border-[var(--border)] bg-white p-6 shadow-[0_8px_30px_rgba(15,23,42,0.06)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_38px_rgba(15,23,42,0.12)]">
      <div className="mb-4 flex items-center justify-between gap-3">
        <Badge>{scheme.provider}</Badge>
        <span className="text-sm font-medium text-[var(--muted)]">{scheme.premium}</span>
      </div>
      <h3 className="text-2xl font-bold text-[var(--text)]">{scheme.name}</h3>
      <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{scheme.description}</p>

      <div className="mt-5 flex flex-wrap gap-2">
        {scheme.features.slice(0, 3).map((feature) => (
          <span key={feature} className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
            {feature}
          </span>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-[var(--border)] pt-4">
        <div>
          <p className="text-xs uppercase tracking-[0.14em] text-[var(--muted)]">Audience</p>
          <p className="mt-1 text-sm font-medium text-[var(--text)]">{scheme.audience}</p>
        </div>
        <Link href={`/insurance/${scheme.id}`}>
          <Button className="px-4 py-2.5 text-xs sm:text-sm">View Details</Button>
        </Link>
      </div>
    </article>
  );
}

export function InsuranceDetails({ scheme }: { scheme: InsuranceScheme }) {
  return (
    <div className="rounded-3xl border border-[var(--border)] bg-white p-6 shadow-[0_8px_30px_rgba(15,23,42,0.06)] md:p-8">
      <div className="flex flex-col gap-4 border-b border-[var(--border)] pb-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--primary)]">{scheme.provider}</p>
          <h1 className="text-3xl font-bold text-[var(--text)] md:text-4xl">{scheme.name}</h1>
        </div>
        <div className="flex gap-2">
          <Badge tone="success">{scheme.premium}</Badge>
          <Badge>{scheme.sumAssured}</Badge>
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <InfoCard label="Waiting Period" value={scheme.waitingPeriod} />
        <InfoCard label="Policy Duration" value={scheme.policyDuration} />
        <InfoCard label="Premium" value={scheme.premium} />
        <InfoCard label="Sum Assured" value={scheme.sumAssured} />
      </div>

      <div className="mt-8 space-y-8">
        <section>
          <h2 className="text-xl font-semibold text-[var(--text)]">Overview</h2>
          <p className="mt-3 text-base leading-7 text-[var(--muted)]">{scheme.overview}</p>
        </section>

        <GridSection title="Eligibility" items={scheme.eligibility} />
        <GridSection title="Conditions" items={scheme.conditions} />
        <GridSection title="Benefits" items={scheme.benefits} />
        <GridSection title="Exclusions" items={scheme.exclusions} />

        <section>
          <h2 className="text-xl font-semibold text-[var(--text)]">What you should know</h2>
          <ul className="mt-4 space-y-3 text-base text-[var(--muted)]">
            {scheme.features.map((feature) => (
              <li key={feature} className="flex items-start gap-3">
                <span className="mt-2 h-2.5 w-2.5 rounded-full bg-[var(--primary)]" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[var(--text)]">Reviews</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {scheme.reviews.map((review) => (
              <div key={review.author} className="rounded-2xl border border-[var(--border)] bg-[var(--background)] p-4">
                <div className="mb-2 flex items-center justify-between">
                  <p className="font-semibold text-[var(--text)]">{review.author}</p>
                  <span className="text-sm text-amber-500">{'★'.repeat(review.rating)}</span>
                </div>
                <p className="text-sm leading-6 text-[var(--muted)]">“{review.quote}”</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function InfoCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-[var(--background)] p-4 ring-1 ring-[var(--border)]">
      <p className="text-xs uppercase tracking-[0.14em] text-[var(--muted)]">{label}</p>
      <p className="mt-2 text-lg font-semibold text-[var(--text)]">{value}</p>
    </div>
  );
}

function GridSection({ title, items }: { title: string; items: string[] }) {
  return (
    <section>
      <h2 className="text-xl font-semibold text-[var(--text)]">{title}</h2>
      <ul className="mt-4 grid gap-3 md:grid-cols-2">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-3 rounded-2xl border border-[var(--border)] bg-[var(--background)] p-3 text-sm leading-6 text-[var(--muted)]">
            <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--accent)]" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
