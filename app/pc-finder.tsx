'use client';

import Link from 'next/link';
import { useState } from 'react';
import { buildQueryParams, exampleBuilds, resolveBuildDetails } from './builds/builds';

type UseCase = 'gaming' | 'creative' | 'development' | 'office';
type Tier = 'value-engineered' | 'balanced' | 'flagship';
type Style = 'rgb' | 'stealth';
type GraphicsNeed = 'dedicated' | 'integrated';

const useCaseOptions: ReadonlyArray<{ value: UseCase; label: string }> = [
  { value: 'gaming', label: 'Gaming' },
  { value: 'creative', label: 'Editing & 3D' },
  { value: 'development', label: 'Coding & Dev' },
  { value: 'office', label: 'Home & Office' },
];

const tierOptions: ReadonlyArray<{ value: Tier; label: string; note: string }> = [
  { value: 'value-engineered', label: 'Value-Engineered', note: 'Maximum performance per rupee with smart value components.' },
  { value: 'balanced', label: 'Balanced Branded', note: 'Popular global brands (MSI, Gigabyte, Corsair, Kingston) with solid warranty.' },
  { value: 'flagship', label: 'Flagship / Studio', note: 'Top-tier global hardware (ASUS, Corsair, Samsung Pro, NZXT) for heavy workloads.' },
];

const styleOptions: ReadonlyArray<{ value: Style; label: string }> = [
  { value: 'rgb', label: 'Glass & RGB airflow' },
  { value: 'stealth', label: 'Clean & quiet (no RGB)' },
];

const gpuOptions: ReadonlyArray<{ value: GraphicsNeed; label: string }> = [
  { value: 'dedicated', label: 'Yes, dedicated GPU' },
  { value: 'integrated', label: 'Not needed right now' },
];

function recommendSlug(useCase: UseCase, tier: Tier, gpuNeed: GraphicsNeed) {
  if (useCase === 'creative') return 'editing-3d-workstation';
  if (useCase === 'gaming') return tier === 'value-engineered' ? 'am4-value-gaming' : 'am5-gaming-rig';
  if (useCase === 'development') return gpuNeed === 'dedicated' ? 'editing-3d-workstation' : 'developer-workstation';
  return gpuNeed === 'dedicated' ? 'am4-value-gaming' : 'quiet-office-pc';
}

export function PcFinder({ whatsappNumber }: { whatsappNumber: string }) {
  const [useCase, setUseCase] = useState<UseCase>('gaming');
  const [tier, setTier] = useState<Tier>('balanced');
  const [style, setStyle] = useState<Style>('rgb');
  const [gpuNeed, setGpuNeed] = useState<GraphicsNeed>('dedicated');

  const recommendedSlug = recommendSlug(useCase, tier, gpuNeed);
  const build = exampleBuilds.find((item) => item.slug === recommendedSlug) ?? exampleBuilds[0];
  const { parts } = resolveBuildDetails(build);
  const builderQuery = buildQueryParams(build.selection, true);

  const selectedUseLabel = useCaseOptions.find((item) => item.value === useCase)?.label ?? useCase;
  const selectedTier = tierOptions.find((item) => item.value === tier) ?? tierOptions[1];
  const selectedStyleLabel = styleOptions.find((item) => item.value === style)?.label ?? style;
  const selectedGpuLabel = gpuOptions.find((item) => item.value === gpuNeed)?.label ?? gpuNeed;

  const whatsappMessage = [
    'Hi CaseNCore, I used the 1-minute PC Finder on your website.',
    `Main use: ${selectedUseLabel}`,
    `Component tier: ${selectedTier.label}`,
    `Look preference: ${selectedStyleLabel}`,
    `Graphics: ${selectedGpuLabel}`,
    '',
    `Recommended starting build: ${build.title}`,
    ...parts.map(({ label, name }) => `- ${label}: ${name}`),
    '',
    'Can you share a quote or suggest any tweaks for my budget?',
  ].join('\n');

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <section className="shell home-section finder-section" id="pc-finder" aria-labelledby="pc-finder-title">
      <div className="section-heading">
        <div>
          <p className="business-label">Not sure which parts to pick?</p>
          <h2 id="pc-finder-title">1-minute PC finder.</h2>
        </div>
        <p>Answer four quick questions to see a compatible starting configuration—then customize it or ask us for a quote.</p>
      </div>

      <div className="finder-layout">
        <div className="finder-questions">
          <fieldset className="finder-group">
            <legend>1. Main use</legend>
            <div className="finder-options">
              {useCaseOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  className="finder-pill"
                  aria-pressed={useCase === option.value}
                  onClick={() => {
                    setUseCase(option.value);
                    if (option.value === 'gaming' || option.value === 'creative') {
                      setGpuNeed('dedicated');
                    } else {
                      setGpuNeed('integrated');
                    }
                    if (option.value === 'development' || option.value === 'office') {
                      setStyle('stealth');
                    }
                  }}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="finder-group">
            <legend>2. Component tier</legend>
            <div className="finder-options">
              {tierOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  className="finder-pill"
                  aria-pressed={tier === option.value}
                  onClick={() => setTier(option.value)}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="finder-group">
            <legend>3. Case style</legend>
            <div className="finder-options">
              {styleOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  className="finder-pill"
                  aria-pressed={style === option.value}
                  onClick={() => setStyle(option.value)}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="finder-group">
            <legend>4. Dedicated graphics card</legend>
            <div className="finder-options">
              {gpuOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  className="finder-pill"
                  aria-pressed={gpuNeed === option.value}
                  onClick={() => setGpuNeed(option.value)}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </fieldset>
        </div>

        <div className="finder-result" aria-live="polite">
          <span className="finder-result-tag">Recommended starting point</span>
          <h3>{build.title}</h3>
          <p className="finder-result-summary">{build.summary}</p>
          <p className="finder-style-note">
            <strong>{selectedTier.label}:</strong> {selectedTier.note}
          </p>
          <p className="finder-style-note">
            <strong>Style note:</strong>{' '}
            {style === 'stealth'
              ? 'We can swap to a solid-panel stealth case like the Fractal Pop Air Black Solid when quoting.'
              : 'We can pair this build with a tempered glass & RGB airflow case like the NZXT H5 Flow RGB or Phanteks XT Pro Ultra.'}
          </p>

          <dl className="finder-parts">
            {parts.map(({ category, label, name }) => (
              <div key={category}>
                <dt>{label}</dt>
                <dd>{name}</dd>
              </div>
            ))}
          </dl>

          <div className="finder-actions">
            <a className="button" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              Ask quote on WhatsApp
            </a>
            <Link className="button button-secondary" href={`/pc-builder?${builderQuery}`}>
              Customize in Builder
            </Link>
            <Link className="text-link" href={`/builds#${build.slug}`}>
              Full build details
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
