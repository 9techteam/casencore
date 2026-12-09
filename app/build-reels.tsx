'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { assemblyStandards, buildReels, type BuildReel } from './build-reels-data';

export function BuildReels({ whatsappNumber }: { whatsappNumber: string }) {
  const [activeReel, setActiveReel] = useState<BuildReel | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!activeReel) return;
    closeButtonRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setActiveReel(null);
    }

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeReel]);

  function reelWhatsappUrl(reel: BuildReel) {
    const message = [
      `Hi CaseNCore, I saw the "${reel.title}" build reel and want to ask about a similar setup.`,
      `Specs shown: ${reel.highlights.join(', ')}`,
      'My budget / requirements:',
    ].join('\n');
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  }

  return (
    <section className="shell home-section reels-section" id="built-by-casencore" aria-labelledby="reels-title">
      <div className="section-heading">
        <div>
          <p className="business-label">Built &amp; tested by CaseNCore</p>
          <h2 id="reels-title">See every build before it ships.</h2>
        </div>
        <p>
          Every custom PC goes through clean cable routing, BIOS setup, and thermal stress testing—plus short build reels you can inspect before ordering yours.
        </p>
      </div>

      <ul className="standards-grid" aria-label="Assembly and warranty standards">
        {assemblyStandards.map((item) => (
          <li className="standard-card" key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </li>
        ))}
      </ul>

      <div className="reels-header">
        <div>
          <h3>Recent build reels</h3>
          <p>Short vertical showcases of builds, cable management, and upgrade work.</p>
        </div>
        <span className="reels-note">9:16 video-ready showcase</span>
      </div>

      <ul className="reels-grid">
        {buildReels.map((reel) => (
          <li className="reel-card" key={reel.id}>
            <button
              type="button"
              className="reel-trigger"
              onClick={() => setActiveReel(reel)}
              aria-label={`Open ${reel.title} build reel`}
            >
              <div className="reel-media">
                {reel.videoSrc ? (
                  <video
                    src={reel.videoSrc}
                    poster={reel.poster}
                    muted
                    playsInline
                    preload="metadata"
                  />
                ) : (
                  <Image
                    src={reel.poster}
                    alt={reel.posterAlt}
                    fill
                    sizes="(min-width: 1280px) 280px, (min-width: 768px) 45vw, 92vw"
                  />
                )}
                <div className="reel-scrim" aria-hidden="true" />
                <div className="reel-top-meta">
                  <span className="reel-tag">{reel.tag}</span>
                  <span className="reel-duration">{reel.duration}</span>
                </div>
                <span className="reel-play-badge" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11-6.86a1 1 0 0 0 0-1.7l-11-6.86A1 1 0 0 0 8 5.14Z" />
                  </svg>
                  {reel.videoSrc ? 'Play reel' : 'Preview build'}
                </span>
                <div className="reel-bottom-meta">
                  <span className="reel-verified">{reel.badge}</span>
                  <h4>{reel.title}</h4>
                  <p>{reel.highlights.slice(0, 2).join(' • ')}</p>
                </div>
              </div>
            </button>
          </li>
        ))}
      </ul>

      {activeReel && (
        <div
          className="reel-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reel-modal-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) setActiveReel(null);
          }}
        >
          <div className="reel-modal">
            <button
              ref={closeButtonRef}
              type="button"
              className="reel-modal-close"
              onClick={() => setActiveReel(null)}
              aria-label="Close build reel preview"
            >
              ×
            </button>
            <div className="reel-modal-media">
              {activeReel.videoSrc ? (
                <video
                  src={activeReel.videoSrc}
                  poster={activeReel.poster}
                  controls
                  autoPlay
                  playsInline
                />
              ) : (
                <div className="reel-modal-poster">
                  <Image
                    src={activeReel.poster}
                    alt={activeReel.posterAlt}
                    fill
                    sizes="(min-width: 768px) 360px, 90vw"
                  />
                  <div className="reel-placeholder-pill">
                    Short video slot — add your 9:16 MP4 clip in <code>public/reels/</code>
                  </div>
                </div>
              )}
            </div>
            <div className="reel-modal-body">
              <span className="reel-tag">{activeReel.tag}</span>
              <h3 id="reel-modal-title">{activeReel.title}</h3>
              <p className="reel-verified">{activeReel.badge}</p>
              <p className="reel-modal-notes">{activeReel.assemblyNotes}</p>
              <ul className="reel-modal-specs">
                {activeReel.highlights.map((spec) => (
                  <li key={spec}>{spec}</li>
                ))}
              </ul>
              <div className="reel-modal-actions">
                <a
                  className="button"
                  href={reelWhatsappUrl(activeReel)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ask for a build like this
                </a>
                <Link
                  className="button button-secondary"
                  href={`/builds#${activeReel.buildSlug}`}
                  onClick={() => setActiveReel(null)}
                >
                  View parts list
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
