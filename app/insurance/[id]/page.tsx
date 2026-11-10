import Link from 'next/link';
import { notFound } from 'next/navigation';
import { InsuranceDetails } from '@/components/insurance';
import { Button } from '@/components/shared';
import { insuranceSchemes } from '@/data/insuranceData';

export default async function InsuranceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const scheme = insuranceSchemes.find((item) => item.id === id);

  if (!scheme) {
    notFound();
  }

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Link href="/insurance">
          <Button className="bg-white text-[var(--text)] ring-1 ring-[var(--border)] hover:bg-slate-50 hover:text-[var(--text)]">
            ← Back to insurance page
          </Button>
        </Link>
        <p className="text-sm text-[var(--muted)]">Sample policy information for educational purposes</p>
      </div>

      <InsuranceDetails scheme={scheme} />

      <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-7 text-amber-900">
        Disclaimer: This page contains sample data for learning and informational use only. Please check with a licensed insurer or financial advisor before choosing a policy.
      </div>
    </main>
  );
}
