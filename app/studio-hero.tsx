'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

const slides = [
  {
    name: 'Gaming rig', image: '/studio/gaming.webp',
    alt: 'Black glass gaming tower with blue fan lighting in a dark studio',
    title: 'Built to', accent: 'play harder.',
    description: 'Pick a PC around the games you play, your monitor, and the performance you want.',
    action: 'Plan a gaming PC', href: '#build-gaming',
  },
  {
    name: 'Workstation', image: '/studio/workstation.webp',
    alt: 'Satin black workstation tower under violet studio lighting',
    title: 'Make room', accent: 'for bigger ideas.',
    description: 'Spec a workstation for editing, 3D rendering, or development around the software you actually use.',
    action: 'Explore workstations', href: '#build-creative',
  },
  {
    name: 'GPU upgrade', image: '/studio/graphics.webp',
    alt: 'Triple fan graphics card photographed under blue studio lighting',
    title: 'Give your rig', accent: 'more headroom.',
    description: 'Find a graphics card that fits your case, power supply, and the games or apps you run.',
    action: 'Explore components', href: '/products?category=graphics-card',
  },
] as const;

export function StudioHero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [pointerInside, setPointerInside] = useState(false);
  const [focusInside, setFocusInside] = useState(false);
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const copy = useRef<HTMLDivElement>(null);
  const slide = slides[activeIndex];
  const rotating = motionAllowed && pageVisible && !paused && !pointerInside && !focusInside;

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: no-preference)');
    const updateMotion = () => setMotionAllowed(media.matches);
    const updateVisibility = () => setPageVisible(!document.hidden);
    updateMotion();
    updateVisibility();
    media.addEventListener('change', updateMotion);
    document.addEventListener('visibilitychange', updateVisibility);
    return () => {
      media.removeEventListener('change', updateMotion);
      document.removeEventListener('visibilitychange', updateVisibility);
    };
  }, []);

  useEffect(() => {
    if (!rotating) return;
    const timer = window.setTimeout(() => setActiveIndex((index) => (index + 1) % slides.length), 6500);
    return () => window.clearTimeout(timer);
  }, [rotating, activeIndex]);

  useEffect(() => {
    if (!copy.current || !window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
    const context = gsap.context(() => {
      gsap.from('[data-hero-copy]', { opacity: 0, y: 12, stagger: 0.055, duration: 0.48, ease: 'power2.out' });
    }, copy);
    return () => context.revert();
  }, [activeIndex]);

  function selectSlide(index: number) {
    setPaused(true);
    setActiveIndex(index);
  }

  return (
    <section
      className="shell studio-hero"
      aria-label="Featured PC setups and hardware"
      aria-roledescription="carousel"
      onPointerEnter={(event) => { if (event.pointerType === 'mouse') setPointerInside(true); }}
      onPointerLeave={() => setPointerInside(false)}
      onFocus={() => setFocusInside(true)}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocusInside(false); }}
    >
      <div className="studio-stage">
        <div className="studio-visual">
          {slides.map(({ image, alt }, index) => (
            <Image key={image} src={image} alt={index === activeIndex ? alt : ''} aria-hidden={index !== activeIndex} data-active={index === activeIndex}
              fill preload={index === 0} loading={index === 0 ? undefined : 'eager'}
              sizes="(min-width: 1440px) 1000px, (min-width: 1024px) 69vw, 100vw" />
          ))}
        </div>
        <div className="studio-inner">
          <div className="studio-copy" ref={copy} aria-live={rotating ? 'off' : 'polite'}>
            <p className="eyebrow" data-hero-copy>CaseNCore studio <span>{slide.name}</span></p>
            <h1 data-hero-copy>{slide.title}{' '}<em>{slide.accent}</em></h1>
            <p className="studio-description" data-hero-copy>{slide.description}</p>
            <div className="hero-actions" data-hero-copy>
              <Link className="button studio-primary" href={slide.href}>{slide.action}</Link>
              <Link className="button button-secondary" href="/consultation">Get build advice</Link>
            </div>
          </div>
        </div>
      </div>
      <div className="studio-controls" aria-label="Slide controls">
        <div className="studio-slide-list">
          {slides.map(({ name, image }, index) => (
            <button key={name} type="button" aria-current={index === activeIndex ? 'true' : undefined} onClick={() => selectSlide(index)}>
              <span className="studio-thumb"><Image src={image} alt="" fill sizes="68px" /></span>
              <span>{name}</span>
            </button>
          ))}
        </div>
        {motionAllowed && (
          <button className="studio-pause" type="button" onClick={() => setPaused((value) => !value)}>
            {paused ? 'Play slides' : 'Pause slides'}
          </button>
        )}
      </div>
    </section>
  );
}
