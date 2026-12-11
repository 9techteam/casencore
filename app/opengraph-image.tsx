import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

export const runtime = 'nodejs';
export const alt = 'CaseNCore | Custom Gaming PCs, Workstations & Components';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpenGraphImage() {
  const logoBuffer = await readFile(join(process.cwd(), 'cnc-logo.png'));
  const logoSrc = `data:image/png;base64,${logoBuffer.toString('base64')}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background: 'linear-gradient(135deg, #090b11 0%, #101b33 55%, #0c3078 100%)',
          color: '#f2f5ff',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div
            style={{
              display: 'flex',
              padding: '14px 20px',
              borderRadius: '12px',
              background: '#ffffff',
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logoSrc} alt="CaseNCore" width={168} height={58} style={{ objectFit: 'contain' }} />
          </div>
          <div
            style={{
              display: 'flex',
              padding: '10px 20px',
              borderRadius: '999px',
              border: '1px solid #3c5079',
              background: '#10182a',
              color: '#57b8fa',
              fontSize: '22px',
              fontWeight: 700,
            }}
          >
            Custom PC Studio
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '940px' }}>
          <div style={{ fontSize: '64px', fontWeight: 800, lineHeight: 1.05, letterSpacing: '-0.03em' }}>
            Custom Gaming PCs, Workstations &amp; Components
          </div>
          <div style={{ fontSize: '28px', color: '#b0bdd2', lineHeight: 1.4 }}>
            Verified compatibility, multi-brand builds, and direct expert consultation.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingTop: '24px',
            borderTop: '1px solid #2a3346',
            fontSize: '24px',
            color: '#57b8fa',
            fontWeight: 600,
          }}
        >
          <span>casencore.com</span>
          <span style={{ color: '#b0bdd2' }}>Gaming • Editing &amp; 3D • Dev • Office Rollouts</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
