import React, { useState } from 'react';
import { WEDDING_CONFIG } from '../data/weddingConfig';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ArchCap, LotusDivider } from './KashiOrnaments';

export default function VenueSection({ onOpenCalendar }) {
  const [cardRef, cardVisible] = useScrollReveal({ threshold: 0.1 });
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(WEDDING_CONFIG.venue.fullAddress);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = WEDDING_CONFIG.venue.fullAddress;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2600);
  };

  return (
    <section className="scroll-section venue-section" id="venue-section">
      <div
        ref={cardRef}
        className={`venue-showcase reveal ${cardVisible ? 'is-visible' : ''}`}
      >
        <p className="section-eyebrow">शुभ स्थान · THE VENUE</p>
        <h2 className="section-title">Where Our Story Unites</h2>
        <LotusDivider className="section-divider" />

        <div className="venue-grand-card">
          <ArchCap className="card-arch-cap" />

          <div className="venue-card-body">
            <span className="venue-date-chip">
              {WEDDING_CONFIG.date.dayAndDate}
            </span>

            <h3 className="venue-name">{WEDDING_CONFIG.venue.name}</h3>
            <p className="venue-address">
              {WEDDING_CONFIG.venue.addressLine1}
              <br />
              {WEDDING_CONFIG.venue.addressLine2}
            </p>

            {/* Interactive Embedded Google Map */}
            <div className="venue-map-frame">
              <iframe
                title={`Google Map location for ${WEDDING_CONFIG.venue.name}, ${WEDDING_CONFIG.venue.shortCity}`}
                src={WEDDING_CONFIG.venue.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

            <div className="venue-highlights">
              {WEDDING_CONFIG.venue.highlights.map((item) => (
                <div key={item.label} className="venue-highlight-box">
                  <span className="highlight-label">{item.label}</span>
                  <span className="highlight-value">{item.value}</span>
                </div>
              ))}
            </div>

            <div className="venue-actions">
              <a
                href={WEDDING_CONFIG.venue.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-crimson"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="3 11 22 2 13 21 11 13 3 11" />
                </svg>
                <span>Open in Google Maps</span>
              </a>

              <button
                type="button"
                className="btn-outline-gold"
                onClick={handleCopyAddress}
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  {copied ? (
                    <polyline points="20 6 9 17 4 12" />
                  ) : (
                    <>
                      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </>
                  )}
                </svg>
                <span>{copied ? 'Address Copied!' : 'Copy Address'}</span>
              </button>

              <button
                type="button"
                className="btn-outline-gold"
                onClick={onOpenCalendar}
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
                <span>Save Date</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
