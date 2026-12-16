import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { CircuitBackground } from './circuit-background';
import { SiteFooter, SiteHeader, SiteWhatsApp } from './site-chrome';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://casencore.com'),
  title: 'CaseNCore | Custom Gaming PCs, Workstations & Components',
  description: 'Get expert help choosing a custom gaming PC, creative workstation, office setup, or individual components. Request a quote from CaseNCore.',
  openGraph: {
    type: 'website',
    siteName: 'CaseNCore',
    title: 'CaseNCore | Custom Gaming PCs, Workstations & Components',
    description: 'Custom gaming PCs, creative workstations, development machines, corporate office setups, and verified PC components with expert consultation.',
    url: 'https://casencore.com',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CaseNCore | Custom Gaming PCs, Workstations & Components',
    description: 'Custom gaming PCs, workstations, and PC components with expert consultation.',
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CircuitBackground />
        <SiteHeader />
        {children}
        <SiteFooter />
        <SiteWhatsApp />
      </body>
    </html>
  );
}
