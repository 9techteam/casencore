import type { Metadata } from 'next';
import Link from 'next/link';
import { whatsappNumber } from '../contact';
import { findProduct } from '../products/catalog';
import { Builder } from './builder';
import { selectedPart, steps, type Selection } from './compatibility';
import './builder.css';

export const metadata: Metadata = {
  title: 'Custom PC Builder | CaseNCore',
  description: 'Choose PC components, check common compatibility requirements, and prepare a parts list for a CaseNCore quote.',
  alternates: { canonical: '/pc-builder' },
};

type Query = Record<string, string | string[] | undefined>;

export default async function PcBuilderPage({ searchParams }: { searchParams: Promise<Query> }) {
  const params = await searchParams;
  const partParam = typeof params.part === 'string' ? params.part : undefined;
  const initialPart = partParam ? findProduct(partParam) : undefined;
  const initialSelection: Selection = initialPart ? { [initialPart.category]: initialPart.slug } : {};

  let preselectedCount = 0;
  for (const { category } of steps) {
    const raw = params[category];
    if (typeof raw !== 'string' || !raw) continue;
    if (category === 'graphics-card' && raw === 'none') {
      initialSelection[category] = null;
      preselectedCount += 1;
      continue;
    }
    const candidate: Selection = { [category]: raw };
    if (selectedPart(candidate, category)) {
      initialSelection[category] = raw;
      preselectedCount += 1;
    }
  }

  const initialStep = preselectedCount >= 2 ? steps.length : 0;

  return (
    <main className="shell builder-page" id="main">
      <nav className="builder-breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">PC Builder</span>
      </nav>
      <header className="builder-heading">
        <h1>Build your PC.</h1>
        <p>Choose your parts to prepare a quote. Each selection opens the next step automatically.</p>
        <p className="builder-note">Parts are from our sample catalog. CaseNCore confirms availability and final compatibility during consultation.</p>
      </header>
      <Builder
        key={JSON.stringify(initialSelection)}
        whatsappNumber={whatsappNumber}
        initialSelection={initialSelection}
        initialStep={initialStep}
      />
    </main>
  );
}
