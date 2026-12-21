import React, { useEffect, useState } from 'react';
import { WEDDING_CONFIG } from '../data/weddingConfig';
import { LotusDivider } from './KashiOrnaments';
import './HeroSection.css';

const PETALS = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  left: `${(i * 6.5 + 2) % 96}%`,
  delay: `${(i * 0.7) % 8}s`,
  duration: `${8 + (i % 5) * 1.6}s`,
  size: 10 + (i % 4) * 3.5,
  drift: (i % 2 === 0 ? 1 : -1) * (24 + (i % 4) * 12),
  variant: i % 3 === 0 ? 'crimson' : i % 3 === 1 ? 'saffron' : 'gold',
}));

const SPARKS = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  left: `${8 + ((i * 13) % 84)}%`,
  bottom: `${6 + ((i * 7) % 28)}%`,
  delay: `${(i * 0.55) % 4.5}s`,
  duration: `${3.2 + (i % 4) * 0.8}s`,
  size: 3 + (i % 3) * 1.8,
}));

export default function HeroSection({ isRevealed, onExplore }) {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrollY(Math.min(window.scrollY, 900));
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const skyOffset = scrollY * 0.22;
  const fgOffset = scrollY * 0.08;
  const copyOffset = scrollY * 0.16;
  const copyOpacity = Math.max(0, 1 - scrollY / 520);

  return (
    <section className="kashi-hero" id="home-section">
      {/* Layer 1: Warm Kashi Sunrise Sky */}
      <div
        className="hero-sky-layer"
        style={{ transform: `translate3d(0, ${skyOffset}px, 0) scale(1.06)` }}
        aria-hidden="true"
      >
        <img src="/hero-sky.webp" alt="" className="hero-sky-img" draggable={false} />
        <div className="hero-sun-glow" />
      </div>

      {/* Layer 2: Upper Sky Invitation Copy (clean negative space above the temple spires) */}
      <div
        className={`hero-copy-stage ${isRevealed ? 'hero-ready' : ''}`}
        style={{
          transform: `translate3d(0, ${copyOffset}px, 0)`,
          opacity: copyOpacity,
        }}
      >
        <p className="hero-invocation">{WEDDING_CONFIG.blessings.invocation}</p>
        <p className="hero-shiva">{WEDDING_CONFIG.blessings.shivaLine}</p>

        <LotusDivider className="hero-divider" />

        <p className="hero-kicker">SHUBH VIVAH</p>

        <h1 className="hero-couple-names">
          <span className="hero-name">{WEDDING_CONFIG.couple.bride}</span>
          <span className="hero-amp">&amp;</span>
          <span className="hero-name">{WEDDING_CONFIG.couple.groom}</span>
        </h1>

        <div className="hero-date-pill">
          <span className="hero-date-dot" />
          <span>{WEDDING_CONFIG.date.displayCaps}</span>
          <span className="hero-date-dot" />
        </div>

        <p className="hero-venue-line">
          {WEDDING_CONFIG.venue.name} · {WEDDING_CONFIG.venue.shortCity}
        </p>
      </div>

      {/* Layer 3: Alpha-transparent Banaras Ghats, Temples, Boats & Floating Diyas */}
      <div
        className="hero-fg-layer"
        style={{ transform: `translate3d(0, ${fgOffset}px, 0)` }}
        aria-hidden="true"
      >
        <img
          src="/hero-fg.webp"
          alt="Illustrated Banaras ghats with glowing diyas on the Ganga"
          className="hero-fg-img"
          draggable={false}
        />
      </div>

      {/* Layer 4: Subtle Rising Diya Sparks & Falling Marigold/Rose Petals */}
      <div className={`hero-atmosphere ${isRevealed ? 'is-active' : ''}`} aria-hidden="true">
        {SPARKS.map((s) => (
          <span
            key={s.id}
            className="hero-diya-spark"
            style={{
              left: s.left,
              bottom: s.bottom,
              width: `${s.size}px`,
              height: `${s.size}px`,
              animationDelay: s.delay,
              animationDuration: s.duration,
            }}
          />
        ))}
        {PETALS.map((p) => (
          <span
            key={p.id}
            className={`hero-petal petal-${p.variant}`}
            style={{
              left: p.left,
              width: `${p.size}px`,
              height: `${p.size * 1.25}px`,
              animationDelay: p.delay,
              animationDuration: p.duration,
              '--drift': `${p.drift}px`,
            }}
          />
        ))}
      </div>

      {/* Bottom warm transition fade into the parchment scroll */}
      <div className="hero-bottom-fade" aria-hidden="true" />

      {/* Scroll Down CTA */}
      <button
        type="button"
        className={`hero-scroll-btn ${isRevealed ? 'hero-ready' : ''}`}
        onClick={onExplore}
        aria-label="Scroll to wedding invitation"
      >
        <span>Scroll the Ghat</span>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="12" y1="5" x2="12" y2="19" />
          <polyline points="19 12 12 19 5 12" />
        </svg>
      </button>
    </section>
  );
}
