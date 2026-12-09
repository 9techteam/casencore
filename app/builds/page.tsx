import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { whatsappLink } from '../contact';
import { buildQueryParams, exampleBuilds, resolveBuildDetails, workloads, type Workload } from './builds';
import './builds.css';

export const metadata: Metadata = {
  title: 'Example PC Builds | CaseNCore',
  description: 'Explore custom PC configurations for gaming, video editing, 3D rendering, development, and office work. Customize parts or request a quote.',
  alternates: { canonical: '/builds' },
};

type Query = Record<string, string | string[] | undefined>;

function queryValue(value: Query[string]) {
  return typeof value === 'string' ? value.trim() : '';
}

export default async function BuildsPage({ searchParams }: { searchParams: Promise<Query> }) {
  const params = await searchParams;
  const requested = queryValue(params.workload);
  const selectedWorkload = Object.hasOwn(workloads, requested) ? (requested as Workload) : '';
  const visibleBuilds = selectedWorkload
    ? exampleBuilds.filter((build) => build.workload === selectedWorkload)
    : exampleBuilds;

  const consultationHref = whatsappLink('Hi CaseNCore, I’d like advice on choosing a custom PC build.\nMain use: \nBudget: \nParts I already own: ');

  return (
    <main className="shell builds-page" id="main">
      <nav className="builds-breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Example Builds</span>
      </nav>

      <header className="builds-heading">
        <h1>Example builds.</h1>
        <p>
          Reference configurations planned around real workloads. Browse the parts list, tweak any component in our PC Builder, or ask CaseNCore for current pricing and availability.
        </p>
      </header>

      <p className="builds-sample">
        <strong>Consultation-first pricing.</strong> Component prices change daily, so builds are quoted on request after confirming stock and your exact requirements.
      </p>

      <nav className="builds-filters" aria-label="Filter builds by workload">
        <Link className="builds-filter" href="/builds" aria-current={selectedWorkload === '' ? 'page' : undefined}>
          All workloads ({exampleBuilds.length})
        </Link>
        {Object.entries(workloads).map(([key, { label }]) => (
          <Link
            key={key}
            className="builds-filter"
            href={`/builds?workload=${key}`}
            aria-current={selectedWorkload === key ? 'page' : undefined}
          >
            {label}
          </Link>
        ))}
      </nav>

      <section aria-label="Example PC configurations">
        <ul className="builds-list">
          {visibleBuilds.map((build) => {
            const { parts, conflicts } = resolveBuildDetails(build);
            const builderQuery = buildQueryParams(build.selection, true);
            const pdfQuery = buildQueryParams(build.selection, false);
            const quoteText = [
              `Hi CaseNCore, could you share a quote and availability for the "${build.title}" example build?`,
              '',
              ...parts.map(({ label, name }) => `${label}: ${name}`),
              '',
              'Any changes or questions:',
            ].join('\n');

            return (
              <li className="build-showcase-card" id={build.slug} key={build.slug}>
                <div className="build-showcase-aside">
                  <div className="build-showcase-media">
                    <Image
                      src={build.image}
                      alt={build.imageAlt}
                      fill
                      sizes="(min-width: 1360px) 460px, (min-width: 1024px) 38vw, 95vw"
                    />
                  </div>
                  <div className="build-guidance">
                    <p><strong>Best for:</strong>{build.targetUse}</p>
                    <p><strong>Focus:</strong>{build.priorities}</p>
                  </div>
                </div>
                <div className="build-showcase-body">
                  <div className="build-showcase-top">
                    <span className="build-workload-tag">{workloads[build.workload].label}</span>
                    {conflicts.length === 0 && (
                      <span className="build-compat-badge">Compatibility checked</span>
                    )}
                  </div>

                  <h2>{build.title}</h2>
                  <p className="build-showcase-summary">{build.summary}</p>

                  <dl className="build-parts-list" aria-label={`${build.title} parts list`}>
                    {parts.map(({ category, label, part, name }) => (
                      <div key={category}>
                        <dt>{label}</dt>
                        <dd>
                          {part ? (
                            <Link href={`/products/${part.slug}`}>{name}</Link>
                          ) : (
                            <span>{name}</span>
                          )}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <p className="build-tip">{build.consultationTip}</p>

                  <div className="build-showcase-actions">
                    <a
                      className="button"
                      href={whatsappLink(quoteText)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Ask for quote
                    </a>
                    <Link className="button button-secondary" href={`/pc-builder?${builderQuery}`}>
                      Customize in PC Builder
                    </Link>
                    <a className="text-link" href={`/pc-builder/pdf?${pdfQuery}`} download>
                      Download PDF
                    </a>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="consultation" aria-labelledby="builds-consultation-title">
        <div>
          <h2 id="builds-consultation-title">Need a different configuration?</h2>
          <p>Tell us your main software, target games, or budget and we’ll recommend a custom parts list.</p>
        </div>
        <div className="hero-actions">
          <a className="button" href={consultationHref} target="_blank" rel="noopener noreferrer">
            Chat on WhatsApp
          </a>
          <Link className="button button-secondary" href="/pc-builder">
            Start from scratch
          </Link>
        </div>
      </section>
    </main>
  );
}
