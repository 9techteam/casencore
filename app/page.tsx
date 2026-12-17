import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { BrandStrip } from './brand-strip';
import { BuildGuide } from './build-guide';
import { BuildReels } from './build-reels';
import { ComponentShowcase } from './component-showcase';
import { displayPhoneNumber, phoneHref, whatsappLink, whatsappNumber } from './contact';
import { PcFinder } from './pc-finder';
import { StudioHero } from './studio-hero';

export const metadata: Metadata = {
  title: 'CaseNCore | Custom Gaming PCs, Workstations & Components',
  description: 'Custom gaming PCs, editing & 3D workstations, office PCs, and individual hardware components built around your workload with direct consultation.',
  alternates: { canonical: '/' },
};

const faqs = [
  ['Can I ask about a single component?', 'Yes. Tell us which part you’re looking for or what you want to improve. Include your current PC specs if you want help checking compatibility.'],
  ['What do I need to start a custom build?', 'A budget and a list of your main games or apps are enough to start. Share your monitor resolution for gaming and any parts you want to reuse.'],
  ['Can I keep parts from my current PC?', 'Yes. Share the exact models of the parts you want to keep so we can check the socket, memory type, power requirements, and case clearance.'],
  ['How do I get a price or check availability?', 'Contact CaseNCore with the part name or your planned build. We can discuss availability and prepare a quote based on your requirements.'],
  ['Can I send a parts list I already made?', 'Yes. Share your shortlist along with what you’ll use the PC for. We can review the parts together and flag any compatibility concerns.'],
] as const;

const consultationUrl = whatsappLink('Hi CaseNCore, I’d like help choosing a PC.\nMain use: \nBudget: \nParts I already own: ');
const businessUrl = whatsappLink('Hi CaseNCore, I’d like to discuss PCs for our office.\nCompany: \nNumber of PCs: \nTeams or software: \nBudget: \nTarget date: ') ?? '#consultation';

const consultationSteps = [
  ['Share your requirements', 'Tell us your budget, the games or apps you use, and any parts you want to keep.'],
  ['Review a parts list', 'We’ll suggest parts and check how they fit together, from the CPU socket to the power supply.'],
  ['Request a quote', 'Once the build suits you, ask for a quote on the full PC or just the parts you need.'],
] as const;

export default function Home() {
  return (
    <main id="main">
      <StudioHero />
      <BrandStrip />
      <BuildGuide whatsappNumber={whatsappNumber} />
      <PcFinder whatsappNumber={whatsappNumber} />
      <ComponentShowcase whatsappNumber={whatsappNumber} />
      <BuildReels whatsappNumber={whatsappNumber} />
      <section className="shell home-section business" id="business" aria-labelledby="business-title">
        <div className="business-image">
          <Image src="/studio/office.webp" alt="Modern office with matching desktop PC setups at shared desks" fill sizes="(min-width: 1360px) 600px, (min-width: 1024px) 46vw, 95vw" />
        </div>
        <div className="business-copy">
          <p className="business-label">Offices, institutes &amp; studios</p>
          <h2 id="business-title">Homes, offices &amp; institutes.<br />Delivered and installed free.</h2>
          <p>Setting up a home studio, outfitting an office team, or equipping a training institute or computer lab? We plan the right PCs for each role with free consultation, free delivery, and free on-site installation.</p>
          <ul>
            <li>Standardized desktops for offices, academies, and computer labs.</li>
            <li>High-performance workstations for design, editing, or engineering teams.</li>
            <li>Free delivery and complete on-site installation wherever you need them.</li>
          </ul>
          <div className="hero-actions">
            <a href={businessUrl} className="button">Discuss your office setup</a>
            <Link href="/business" className="button button-secondary">Explore business setups</Link>
          </div>
        </div>
      </section>
      <section className="shell home-section upgrade" id="upgrades" aria-labelledby="upgrades-title">
        <div className="upgrade-copy">
          <h2 id="upgrades-title">Upgrade the PC you already own</h2>
          <p>Start with the part of your system that’s holding you back. Knowing your current parts helps us check what you can keep and which upgrades make sense together.</p>
          <Link className="text-link" href="/consultation?type=upgrade#inquiry-form">Check upgrade compatibility</Link>
        </div>
        <div className="upgrade-checklist">
          <h3>What to share with us</h3>
          <ul>
            <li>Your CPU, motherboard, and current RAM</li>
            <li>Your graphics card, power supply, and case model</li>
            <li>The apps or games you want to run better</li>
            <li>Your upgrade budget and any parts you want to keep</li>
          </ul>
        </div>
      </section>
      <section className="shell home-section process" id="process" aria-labelledby="process-title">
        <h2 id="process-title">From idea to parts list</h2>
        <ol className="process-list">
          {consultationSteps.map(([title, description]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="shell home-section faq" id="faq" aria-labelledby="faq-title">
        <div>
          <h2 id="faq-title">Frequently asked questions</h2>
          <p>What to know before planning a build or asking for a quote.</p>
        </div>
        <div className="faq-list">
          {faqs.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="shell consultation" id="consultation" aria-labelledby="consultation-title">
        <div>
          <h2 id="consultation-title">Start with a free consultation.</h2>
          <p>Share your budget, what you’ll use the PC for, and any parts you already own—with free delivery and installation on complete builds.</p>
        </div>
        <div className="hero-actions">
          <a className="button" href={consultationUrl} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
          <a className="button button-secondary" href={phoneHref}>Call {displayPhoneNumber}</a>
          <Link className="button button-secondary" href="/consultation">Inquiry form</Link>
        </div>
      </section>
    </main>
  );
}
