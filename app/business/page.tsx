import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { whatsappLink, whatsappNumber } from '../contact';
import { OfficePlanner } from './office-planner';
import './business.css';

export const metadata: Metadata = {
  title: 'For Businesses | Office PCs & Team Workstations | CaseNCore',
  description: 'Standardized office desktops, developer machines, and creative workstations planned for your team. Request a custom rollout quote from CaseNCore.',
  alternates: { canonical: '/business' },
};

const teamProfiles = [
  {
    tag: 'Operations & Admin',
    title: 'Everyday office desktops',
    description: 'Consistent, quiet systems built for browser workflows, accounting suites, spreadsheets, and video meetings.',
    specs: [
      'Integrated graphics with HDMI & DisplayPort support',
      '16 GB to 32 GB memory and fast NVMe boot storage',
      'Clean non-RGB steel cases with low fan noise',
    ],
    href: '/builds?workload=office',
    cta: 'View office example build',
  },
  {
    tag: 'Engineering & IT',
    title: 'Developer workstations',
    description: 'Configured for heavy compilation, Docker containers, local databases, and virtual machines without thermal throttling.',
    specs: [
      'Multi-core AM5 processors and 32 GB+ DDR5 memory',
      'Fast PCIe 4.0 NVMe drives with spare M.2 slots',
      '750 W power headroom if adding a GPU later',
    ],
    href: '/builds?workload=development',
    cta: 'View developer example build',
  },
  {
    tag: 'Creative & CAD',
    title: 'Editing, 3D & design rigs',
    description: 'Dedicated NVIDIA graphics and sustained cooling for Premiere Pro, DaVinci Resolve, Blender, and CAD viewports.',
    specs: [
      'Discrete RTX GPUs sized to your viewport and export needs',
      'Separate OS and scratch storage options',
      '2.5 Gb Ethernet and Wi-Fi 6E for fast asset transfers',
    ],
    href: '/builds?workload=creative',
    cta: 'View creative example build',
  },
  {
    tag: 'Fleet Upgrades',
    title: 'Existing office PC upgrades',
    description: 'Extend the life of current office machines by targeting bottlenecks like RAM, SSD storage, or graphics cards.',
    specs: [
      'Compatibility checks against your current boards and PSUs',
      'Batch SSD and memory upgrades to reduce downtime',
      'Reuse healthy cases and storage where practical',
    ],
    href: '/products',
    cta: 'Browse individual components',
  },
] as const;

const rolloutSteps = [
  ['01', 'Free consultation & planning', 'Tell us how many desks or lab seats you are setting up and what apps each team or course runs daily.'],
  ['02', 'Standardize 1–3 specs', 'We recommend repeatable configurations per role so spares, upgrades, and support stay simple.'],
  ['03', 'Confirm stock & quote', 'We verify component availability and send a clear, itemized quote tailored to your quantity and timeline.'],
  ['04', 'Free delivery & installation', 'Every tower is stress-tested, delivered free to your office or institute, and installed ready to use.'],
] as const;

const businessFaqs = [
  [
    'Can we order identical configurations for all desks?',
    'Yes. Standardizing one configuration for general staff makes future upgrades, troubleshooting, and spare parts much easier for your team.',
  ],
  [
    'Can one order mix office PCs and heavy workstations?',
    'Yes. Many offices combine a standard admin desktop with higher-spec machines for developers, editors, or designers in the same rollout.',
  ],
  [
    'Why are prices not listed on the website?',
    'Component prices fluctuate frequently and bulk setups depend on exact specifications and current stock. Sharing your desk count lets us prepare an accurate, up-to-date quote.',
  ],
  [
    'Can CaseNCore help upgrade PCs our office already owns?',
    'Yes. Share the current motherboard, CPU, RAM, and power supply details (or ask us how to check them) and we’ll advise which upgrades are worthwhile.',
  ],
] as const;

export default function BusinessPage() {
  const directWhatsapp = whatsappLink('Hi CaseNCore, I’d like to discuss PCs for our business.\nCompany: \nNumber of PCs: \nTeams or software: \nTarget timeline: ');

  return (
    <main className="shell business-page" id="main">
      <nav className="business-breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">For Businesses</span>
      </nav>

      <header className="business-hero">
        <div className="business-hero-copy">
          <p className="business-label">Offices, institutes &amp; teams</p>
          <h1>One office or institute. The right PC for each seat.</h1>
          <p>
            Setting up a new office, expanding a studio, or equipping a training institute or computer lab? We help plan reliable configurations for each role and include free consultation, free delivery, and free on-site installation.
          </p>
          <div className="hero-actions">
            <a className="button" href="#rollout-planner">Plan your rollout</a>
            <a className="button button-secondary" href={directWhatsapp} target="_blank" rel="noopener noreferrer">
              Chat on WhatsApp
            </a>
          </div>
        </div>
        <div className="business-hero-media">
          <Image
            src="/studio/office.webp"
            alt="Modern office with matching desktop PC setups at shared desks"
            fill
            preload
            sizes="(min-width: 1360px) 560px, (min-width: 1024px) 44vw, 95vw"
          />
        </div>
      </header>

      <section className="business-section" aria-labelledby="business-teams-title">
        <div className="section-heading">
          <h2 id="business-teams-title">Configurations by department.</h2>
          <p>Avoid overpaying for idle hardware or under-specifying the teams that need real compute power.</p>
        </div>
        <ul className="business-teams-grid">
          {teamProfiles.map((profile) => (
            <li className="business-team-card" key={profile.title}>
              <span className="business-team-tag">{profile.tag}</span>
              <h3>{profile.title}</h3>
              <p>{profile.description}</p>
              <ul className="business-team-specs">
                {profile.specs.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <Link className="text-link" href={profile.href}>
                {profile.cta}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="business-section" aria-labelledby="business-process-title">
        <div className="section-heading">
          <h2 id="business-process-title">How an office rollout works.</h2>
          <p>A straightforward consultation process from desk count to tested systems.</p>
        </div>
        <ol className="business-steps">
          {rolloutSteps.map(([stepNumber, title, description]) => (
            <li key={title}>
              <span className="business-step-num">Step {stepNumber}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="business-section" id="rollout-planner" aria-labelledby="rollout-planner-title">
        <div className="section-heading">
          <h2 id="rollout-planner-title">Build your office rollout brief.</h2>
          <p>Enter your approximate PC counts by role and send the summary straight to CaseNCore for a quote.</p>
        </div>
        <OfficePlanner whatsappNumber={whatsappNumber} />
      </section>

      <section className="business-section faq" aria-labelledby="business-faq-title">
        <div>
          <h2 id="business-faq-title">Business FAQs</h2>
          <p>Common questions from founders, studio leads, and office IT coordinators.</p>
        </div>
        <div className="faq-list">
          {businessFaqs.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}
