import React from 'react';
import { WEDDING_CONFIG } from '../data/weddingConfig';
import { LotusDivider } from './KashiOrnaments';

export default function FooterSection({ onReplayDoors }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="kashi-footer">
      {/* Decorative dusk silhouette band reusing hero-fg.webp */}
      <div className="footer-ghat-backdrop" aria-hidden="true">
        <img src="/hero-fg.webp" alt="" className="footer-ghat-img" draggable={false} />
        <div className="footer-ghat-wash" />
      </div>

      <div className="footer-content">
        <p className="footer-chant">{WEDDING_CONFIG.blessings.closingChant}</p>

        <div className="footer-crest-wrap">
          <img
            src="/logo.png"
            alt={WEDDING_CONFIG.couple.displayNames}
            className="footer-logo"
          />
        </div>

        <h3 className="footer-names">{WEDDING_CONFIG.couple.displayNames}</h3>
        <p className="footer-meta">
          {WEDDING_CONFIG.date.fullDate} · {WEDDING_CONFIG.venue.name},{' '}
          {WEDDING_CONFIG.venue.shortCity}
        </p>

        <LotusDivider tone="light" className="footer-divider" />

        <p className="footer-compliments">With Best Compliments From</p>
        <p className="footer-family">{WEDDING_CONFIG.families.hostLine}</p>
        <p className="footer-hashtag">{WEDDING_CONFIG.couple.hashtag}</p>

        <div className="footer-buttons">
          <button
            type="button"
            className="footer-ghost-btn"
            onClick={onReplayDoors}
          >
            Replay Opening Doors
          </button>
          <button
            type="button"
            className="footer-ghost-btn"
            onClick={scrollToTop}
          >
            Back to Top
          </button>
        </div>

        <p className="footer-signature">{WEDDING_CONFIG.families.signature}</p>
      </div>
    </footer>
  );
}
