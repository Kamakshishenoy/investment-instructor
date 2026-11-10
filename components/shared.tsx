import type { ReactNode } from 'react';

export function SectionHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div style={{ marginBottom: '2rem' }}>
      {eyebrow ? (
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--primary)]">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-3xl font-bold text-[var(--text)] sm:text-4xl">{title}</h2>
      {description ? (
        <p className="mt-3 max-w-2xl text-base text-[var(--muted)]">{description}</p>
      ) : null}
    </div>
  );
}

export function Badge({ children, tone = 'primary' }: { children: ReactNode; tone?: 'primary' | 'success' | 'neutral' }) {
  const tones = {
    primary: 'bg-[var(--primary-soft)] text-[var(--primary)]',
    success: 'bg-[var(--success-soft)] text-[var(--success)]',
    neutral: 'bg-slate-100 text-slate-700',
  };

  return <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${tones[tone]}`}>{children}</span>;
}

export function Button({
  children,
  type = 'button',
  className = '',
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { children: ReactNode }) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center rounded-xl bg-[var(--primary)] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/30 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function LoadingState({ message = 'Loading…' }: { message?: string }) {
  return (
    <div className="flex items-center justify-center rounded-2xl border border-[var(--border)] bg-white p-8 text-sm text-[var(--muted)] shadow-sm">
      <div className="h-4 w-4 animate-pulse rounded-full bg-[var(--primary)]" />
      <span className="ml-3">{message}</span>
    </div>
  );
}

export function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-[var(--border)] bg-[var(--background)] p-8 text-center">
      <h3 className="text-lg font-semibold text-[var(--text)]">{title}</h3>
      <p className="mt-2 text-sm text-[var(--muted)]">{description}</p>
    </div>
  );
}

export function ErrorMessage({ message }: { message: string }) {
  return <p className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{message}</p>;
}
