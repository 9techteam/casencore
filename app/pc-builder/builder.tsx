'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { products, type Category } from '../products/catalog';
import { productImage } from '../products/images';
import { checkCompatibility, partList, selectedPart, steps, type Selection } from './compatibility';

const requiredSteps = steps.filter(({ category }) => category !== 'graphics-card');

export function Builder({
  whatsappNumber,
  initialSelection,
  initialStep = 0,
}: {
  whatsappNumber: string | null;
  initialSelection: Selection;
  initialStep?: number;
}) {
  const [selection, setSelection] = useState<Selection>(initialSelection);
  const [stepIndex, setStepIndex] = useState(initialStep);
  const [copyStatus, setCopyStatus] = useState('');
  const sectionHeading = useRef<HTMLHeadingElement>(null);
  const focusNext = useRef(false);
  const reviewing = stepIndex === steps.length;
  const step = steps[stepIndex];
  const findings = checkCompatibility(selection);
  const conflicts = findings.filter(({ severity }) => severity === 'conflict');
  const notes = findings.filter(({ severity }) => severity === 'review');
  const missing = requiredSteps.filter(({ category }) => !selectedPart(selection, category));
  const parts = partList(selection);
  const selectedCount = parts.filter(({ part }) => part).length;
  const ready = missing.length === 0 && conflicts.length === 0;
  const partsList = parts.map(({ label, name }) => `${label}: ${name}`);
  const pdfQuery = new URLSearchParams(parts.flatMap(({ category, part }) => part ? [[category, part.slug]] : []));
  const casePart = selectedPart(selection, 'case');
  const summary = ['Hi CaseNCore, could you quote this PC build?', '', ...partsList, '', 'Main use:', 'Budget:'].join('\n');
  const quoteUrl = ready && whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Hi CaseNCore, could you quote the PC build in the PDF I’m sharing?')}`
    : null;
  const baseline = step ? checkCompatibility({ ...selection, [step.category]: null }) : [];

  useEffect(() => {
    if (focusNext.current) {
      sectionHeading.current?.focus();
      focusNext.current = false;
    }
  }, [stepIndex]);

  function goToStep(index: number) {
    if (index === stepIndex) return;
    focusNext.current = true;
    setStepIndex(index);
  }

  function choosePart(category: Category, slug: string | null) {
    setSelection((current) => ({ ...current, [category]: slug }));
    setCopyStatus('');
    goToStep(stepIndex + 1);
  }

  function removePart(category: Category, index: number) {
    setSelection((current) => ({ ...current, [category]: undefined }));
    setCopyStatus('');
    if (index === stepIndex) sectionHeading.current?.focus();
    else goToStep(index);
  }

  async function copyParts() {
    try {
      await navigator.clipboard.writeText(summary);
      setCopyStatus('Parts list copied.');
    } catch {
      setCopyStatus('Could not copy automatically. Select the text in the parts list to copy it manually.');
    }
  }

  return (
    <div className="builder-layout">
      <section className="builder-workspace" aria-label="Choose build parts">
        <ol className="builder-steps" aria-label="Build steps">
          {steps.map(({ category, label }, index) => {
            const chosen = Boolean(selection[category]) || (category === 'graphics-card' && selection[category] === null);
            return (
              <li key={category}>
                <span className="builder-step" aria-current={stepIndex === index ? 'step' : undefined}>
                  <span aria-hidden="true">{chosen ? '✓' : index + 1}</span>{label}
                </span>
              </li>
            );
          })}
          <li><span className="builder-step" aria-current={reviewing ? 'step' : undefined}>Review</span></li>
        </ol>
        <div className="builder-panel">
          <h2 ref={sectionHeading} tabIndex={-1}>{reviewing ? 'Review your build' : step.label}</h2>
          {reviewing ? (
            <div className="builder-review">
              {!ready && (
                <p>{missing.length > 0 ? `Select the missing parts: ${missing.map(({ label }) => label.toLowerCase()).join(', ')}.` : 'Resolve the compatibility conflicts to request a quote.'}</p>
              )}
              <label htmlFor="build-quote-text">Quote message</label>
              <textarea id="build-quote-text" readOnly value={summary} rows={11} />
              <div className="builder-actions">
                {selectedCount > 0 && <a className="button" href={`/pc-builder/pdf?${pdfQuery}`} download>Download PDF</a>}
                {quoteUrl && <a className="button button-secondary" href={quoteUrl} target="_blank" rel="noopener noreferrer">Open WhatsApp</a>}
                <button className="button button-secondary" type="button" onClick={copyParts} disabled={!selectedCount}>Copy parts list</button>
              </div>
              <div className="builder-quote-note">
                <h3>Get a price for your build</h3>
                <p>Once your build is ready, download the PDF, open WhatsApp, and attach the file to your message. Send it to CaseNCore for a price quote.</p>
              </div>
              <p className="builder-note" role="status">{copyStatus}</p>
            </div>
          ) : (
            <>
              <p className="builder-guide">{step.guide}</p>
              <div className={`builder-options${step.category === 'case' ? ' builder-case-options' : ''}`} role="group" aria-label={`Choose a ${step.label.toLowerCase()}`}>
                {products.filter(({ category }) => category === step.category).map((product) => {
                  const name = `${product.brand} ${product.name}`;
                  const issues = checkCompatibility({ ...selection, [step.category]: product.slug }).filter(
                    (item) => item.severity === 'conflict' && !baseline.some((existing) => existing.message === item.message),
                  );
                  return (
                    <div className="builder-option" key={product.slug}>
                      <button type="button" className="builder-choice" aria-pressed={selection[step.category] === product.slug} onClick={() => choosePart(step.category, product.slug)}>
                        <span className="builder-part-image"><Image src={productImage(product)} alt="" fill unoptimized sizes={step.category === 'case' ? '250px' : '88px'} /></span>
                        <span className="builder-choice-copy">
                          <strong>{name}</strong>
                          <small>{product.specs.map(([, value]) => value).join(' · ')}</small>
                          {issues.map(({ message }) => <small className="builder-option-conflict" key={message}>{message}</small>)}
                        </span>
                      </button>
                      <Link className="text-link" aria-label={`View specifications for ${name}`} href={`/products/${product.slug}`} target="_blank" rel="noopener noreferrer">Specs <span className="sr-only">(opens in a new tab)</span></Link>
                    </div>
                  );
                })}
                {step.category === 'graphics-card' && (
                  <button className="button button-secondary builder-skip" type="button" onClick={() => choosePart(step.category, null)}>
                    Continue without a dedicated GPU
                  </button>
                )}
              </div>
            </>
          )}
          <div className="builder-actions builder-navigation">
            {stepIndex > 0 && <button className="button button-secondary" type="button" onClick={() => goToStep(stepIndex - 1)}>Back</button>}
          </div>
        </div>
      </section>

      <aside className="builder-summary builder-panel" aria-labelledby="builder-summary-title">
        <h2 id="builder-summary-title">Your Build</h2>
        {casePart && (
          <figure className="builder-case-preview">
            <div><Image src={productImage(casePart)} alt="" fill unoptimized sizes="(min-width: 1360px) 420px, (min-width: 1024px) 38vw, 90vw" /></div>
            <figcaption>{casePart.brand} {casePart.name}</figcaption>
          </figure>
        )}
        <dl>
          {parts.map(({ category, label, part, name }, index) => (
              <div key={category}>
                <dt>{part && <span className="builder-part-image"><Image src={productImage(part)} alt="" fill unoptimized sizes="40px" /></span>}{label}</dt>
                <dd>
                  <button type="button" onClick={() => goToStep(index)} aria-label={`Edit ${label.toLowerCase()}`}>
                    {part ? name : category === 'graphics-card' && selection[category] === null ? 'No dedicated GPU' : 'Choose part'}
                  </button>
                  {part && <button type="button" className="builder-remove" aria-label={`Remove ${name}`} onClick={() => removePart(category, index)}>×</button>}
                </dd>
              </div>
          ))}
        </dl>
        {selectedCount > 0 && !reviewing && (
          <button type="button" className="text-link builder-review-link" onClick={() => goToStep(steps.length)}>Review current build</button>
        )}
        <div className="builder-checks" aria-live="polite">
          <h3>{conflicts.length > 0 ? 'Compatibility conflicts' : selectedCount < 2 ? 'Compatibility checks' : 'No conflicts found in the checks run'}</h3>
          {conflicts.length > 0 && <ul className="builder-conflicts">{conflicts.map(({ message }) => <li key={message}>{message}</li>)}</ul>}
          {selectedCount < 2 && conflicts.length === 0 && <p className="builder-note">Select parts to check socket, memory, clearance, and power requirements.</p>}
          {notes.length > 0 && (
            <>
              <h4>Needs manual review</h4>
              <ul>{notes.map(({ message }) => <li key={message}>{message}</li>)}</ul>
            </>
          )}
          {ready && <p className="builder-note">Before assembly, confirm cooling clearance and total power needs for the full build.</p>}
        </div>
      </aside>
    </div>
  );
}
