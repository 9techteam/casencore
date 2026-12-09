import type { Metadata } from 'next';
import Link from 'next/link';
import { contactEmail, displayPhoneNumber, emailHref, phoneHref, whatsappLink, whatsappNumber } from '../contact';
import { ConsultationForm } from './consultation-form';
import './consultation.css';

export const metadata: Metadata = {
  title: 'PC Consultation & Quote Inquiry | CaseNCore',
  description: 'Get expert guidance from CaseNCore on which custom PC or component upgrade fits your work, games, and budget via WhatsApp, phone call, or inquiry form.',
  alternates: { canonical: '/consultation' },
};

const prepTopics = [
  {
    title: 'For a new custom PC',
    items: [
      'Your main games, creative apps, or work software',
      'Monitor resolution and refresh rate (e.g. 1080p 144Hz, 1440p, 4K)',
      'Approximate budget range so we balance CPU, GPU, and storage',
      'Whether you need Wi-Fi, extra storage, or a quiet non-RGB case',
    ],
  },
  {
    title: 'For an upgrade',
    items: [
      'Your current processor, motherboard, and RAM capacity',
      'Your power supply wattage and PC case model (for GPU fit)',
      'What feels slow right now (gaming FPS, rendering, multitasking)',
      'Parts you definitely want to keep',
    ],
  },
  {
    title: 'For single parts & quotes',
    items: [
      'Exact component names or slugs from our catalog',
      'Your existing system specs if you want us to check compatibility',
      'City for pickup or shipping coordination',
      'Quantity if ordering for a studio or office',
    ],
  },
] as const;

export default async function ConsultationPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string | string[] }>;
}) {
  const params = await searchParams;
  const typeParam = typeof params.type === 'string' ? params.type.trim().toLowerCase() : '';
  const initialType = typeParam === 'upgrade' ? 'Upgrade an existing PC' : undefined;
  const quickWhatsappUrl = whatsappLink('Hi CaseNCore, I’d like guidance on choosing the right PC or components.');

  return (
    <main className="shell consultation-page" id="main">
      <nav className="consultation-breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Consultation</span>
      </nav>

      <header className="consultation-hero">
        <p className="consultation-eyebrow">Expert guidance • No guesswork</p>
        <h1>Tell us what you do. We’ll guide the build.</h1>
        <p>
          CaseNCore doesn’t list static prices or push one-size-fits-all boxes. Message us on WhatsApp, call directly, or fill out the guided inquiry form so we can recommend the right parts for your work and share today’s quote.
        </p>
      </header>

      <section className="consultation-channels" aria-label="Consultation channels">
        <article className="channel-card">
          <span className="channel-label">Fastest response</span>
          <h2>Chat on WhatsApp</h2>
          <p>Share your budget, software, or a saved PC Builder PDF and get direct recommendations from our team.</p>
          <p className="channel-meta">{displayPhoneNumber}</p>
          <a className="button" href={quickWhatsappUrl} target="_blank" rel="noopener noreferrer">
            Start WhatsApp chat
          </a>
        </article>

        <article className="channel-card">
          <span className="channel-label">Talk directly</span>
          <h2>Call or email CaseNCore</h2>
          <p>Prefer speaking on a phone call or emailing your requirements and parts list?</p>
          <p className="channel-meta">
            <a href={phoneHref}>{displayPhoneNumber}</a>
            <br />
            <a href={emailHref}>{contactEmail}</a>
          </p>
          <a className="button button-secondary" href={phoneHref}>
            Call now
          </a>
        </article>

        <article className="channel-card">
          <span className="channel-label">Structured brief</span>
          <h2>Guided inquiry form</h2>
          <p>Not sure how to explain your requirements? Use the form below to organize your specs and preferences first.</p>
          <p className="channel-meta">2-minute checklist</p>
          <a className="button button-secondary" href="#inquiry-form">
            Fill inquiry form
          </a>
        </article>
      </section>

      <section className="consultation-section" id="inquiry-form" aria-labelledby="inquiry-form-title">
        <div className="section-heading">
          <h2 id="inquiry-form-title">Guided PC inquiry form.</h2>
          <p>Share your workload, budget range, and any parts you already own. Send the generated brief via WhatsApp or call us.</p>
        </div>
        <ConsultationForm
          whatsappNumber={whatsappNumber}
          phoneHref={phoneHref}
          displayPhoneNumber={displayPhoneNumber}
          initialType={initialType}
        />
      </section>

      <section className="consultation-section" aria-labelledby="prep-title">
        <div className="section-heading">
          <h2 id="prep-title">What helps us guide you faster.</h2>
          <p>Don’t worry if you don’t know every technical detail—even a rough idea is enough to start.</p>
        </div>
        <ul className="prep-grid">
          {prepTopics.map((topic) => (
            <li className="prep-card" key={topic.title}>
              <h3>{topic.title}</h3>
              <ul>
                {topic.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <section className="consultation" aria-labelledby="consultation-explore-title">
        <div>
          <h2 id="consultation-explore-title">Want to shortlist parts first?</h2>
          <p>Explore example builds by workload or assemble your own compatible parts list before messaging us.</p>
        </div>
        <div className="hero-actions">
          <Link className="button" href="/pc-builder">Open PC Builder</Link>
          <Link className="button button-secondary" href="/builds">Browse example builds</Link>
        </div>
      </section>
    </main>
  );
}
