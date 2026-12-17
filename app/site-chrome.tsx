import Image from 'next/image';
import Link from 'next/link';
import logo from '../cnc-logo.png';
import { contactEmail, displayPhoneNumber, emailHref, facebookUrl, instagramUrl, phoneHref, whatsappLink } from './contact';
import { MobileNav } from './mobile-nav';

const navigation = [
  ['Example builds', '/builds'],
  ['Products', '/products'],
  ['For businesses', '/business'],
  ['Consultation', '/consultation'],
] as const;

function BrandLogo() {
  return (
    <Link className="brand-logo" href="/" aria-label="CaseNCore home">
      <Image src={logo} alt="CaseNCore" unoptimized />
    </Link>
  );
}

export function SiteHeader() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="shell header-inner">
          <BrandLogo />
          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
          </nav>
          <div className="header-actions">
            <Link className="button header-cta" href="/pc-builder">PC Builder</Link>
            <MobileNav items={navigation} />
          </div>
        </div>
      </header>
      <div className="service-perks-bar" role="region" aria-label="CaseNCore complimentary services">
        <div className="shell service-perks-inner">
          <ul className="service-perks-list">
            <li>
              <span className="perk-dot" aria-hidden="true" />
              <strong>Free Consultation</strong>
              <span>Expert build &amp; upgrade advice</span>
            </li>
            <li>
              <span className="perk-dot" aria-hidden="true" />
              <strong>Free Delivery</strong>
              <span>Homes, offices &amp; institutes</span>
            </li>
            <li>
              <span className="perk-dot" aria-hidden="true" />
              <strong>Free Installation</strong>
              <span>Complete on-site setup included</span>
            </li>
          </ul>
          <Link className="service-perks-cta" href="/consultation">
            Book free consultation →
          </Link>
        </div>
      </div>
    </>
  );
}

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <div>
          <BrandLogo />
          <p>Custom PCs, components, and upgrade advice.</p>
          <p className="footer-contact">
            <a href={emailHref}>{contactEmail}</a>
            <span aria-hidden="true"> · </span>
            <a href={phoneHref}>{displayPhoneNumber}</a>
          </p>
          <div className="footer-social">
            <a
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="CaseNCore on Facebook"
            >
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M13.5 21v-7.5h2.52l.38-2.92H13.5V8.72c0-.85.24-1.42 1.45-1.42h1.55V4.68c-.27-.04-1.19-.12-2.26-.12-2.24 0-3.77 1.37-3.77 3.88v2.14H7.94v2.92h2.53V21h3.03Z" />
              </svg>
              <span>Facebook</span>
            </a>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="CaseNCore on Instagram"
            >
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.9" />
                <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.9" />
                <circle cx="17.4" cy="6.6" r="1.2" fill="currentColor" />
              </svg>
              <span>Instagram</span>
            </a>
          </div>
        </div>
        <nav aria-label="Footer navigation">
          {navigation.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
          <Link href="/pc-builder">PC Builder</Link>
          <Link href="/#faq">FAQs</Link>
        </nav>
      </div>
      <div className="shell footer-bottom">
        <p>© {year} CaseNCore. All rights reserved.</p>
      </div>
    </footer>
  );
}

export function SiteWhatsApp() {
  return (
    <a className="site-whatsapp" href={whatsappLink('Hi CaseNCore, I’d like to ask about a PC or component.')} target="_blank" rel="noopener noreferrer" aria-label="Chat with CaseNCore on WhatsApp">
      <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none">
        <path d="M12 2.25a9.5 9.5 0 0 0-8.26 14.2l-1.1 4.88 4.87-1.15A9.5 9.5 0 1 0 12 2.25Z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
        <path d="M8.45 6.91c.22-.21.52-.31.85-.28l.4.03c.19.02.33.12.42.32l.91 2.12c.08.19.07.38-.06.54l-.7.88c-.1.13-.1.28-.01.43.65 1.1 1.63 1.98 2.81 2.55.16.08.29.07.41-.08l.8-.95c.13-.15.29-.18.49-.1l2.07.99c.18.08.28.2.29.39.02.72-.33 1.48-.92 1.86-.52.33-1.13.42-1.7.29-3.75-.84-6.34-3.33-7.1-6.2-.26-1.01.15-2.1.99-2.79Z" fill="currentColor" />
      </svg>
    </a>
  );
}
