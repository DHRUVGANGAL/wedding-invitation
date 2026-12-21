import React, { useEffect, useState } from 'react';
import { WEDDING_CONFIG } from '../data/weddingConfig';
import { useScrollReveal } from '../hooks/useScrollReveal';
import ScratchCard from './ScratchCard';
import { LotusDivider } from './KashiOrnaments';

function computeTimeLeft(targetIso) {
  const target = new Date(targetIso).getTime();
  const diff = Math.max(0, target - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function CountdownAndReveal({ onOpenCalendar }) {
  const [sectionRef, isVisible] = useScrollReveal({ threshold: 0.1 });
  const [timeLeft, setTimeLeft] = useState(() =>
    computeTimeLeft(WEDDING_CONFIG.date.isoStart)
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(computeTimeLeft(WEDDING_CONFIG.date.isoStart));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const pad = (n) => String(n).padStart(2, '0');

  return (
    <section className="scroll-section countdown-section" id="save-date-section">
      <div
        ref={sectionRef}
        className={`countdown-wrapper reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <p className="section-eyebrow">शुभ मुहूर्त · THE WAITING</p>
        <h2 className="section-title">Counting Down to Forever</h2>
        <LotusDivider className="section-divider" />

        <div className="countdown-grid" role="timer" aria-live="off">
          <div className="countdown-tile">
            <span className="countdown-value">{timeLeft.days}</span>
            <span className="countdown-unit">Days</span>
          </div>
          <div className="countdown-tile">
            <span className="countdown-value">{pad(timeLeft.hours)}</span>
            <span className="countdown-unit">Hours</span>
          </div>
          <div className="countdown-tile">
            <span className="countdown-value">{pad(timeLeft.minutes)}</span>
            <span className="countdown-unit">Minutes</span>
          </div>
          <div className="countdown-tile">
            <span className="countdown-value">{pad(timeLeft.seconds)}</span>
            <span className="countdown-unit">Seconds</span>
          </div>
        </div>

        <ScratchCard />

        <div className="countdown-actions">
          <button
            type="button"
            className="btn-primary-crimson"
            onClick={onOpenCalendar}
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            <span>Add to Calendar</span>
          </button>

          <a
            href={WEDDING_CONFIG.venue.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline-gold"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>View Venue Map</span>
          </a>
        </div>
      </div>
    </section>
  );
}
