import React from 'react';
import { WEDDING_CONFIG } from '../data/weddingConfig';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ArchCap, LotusDivider } from './KashiOrnaments';

export default function BlessingSection() {
  const [cardRef, cardVisible] = useScrollReveal({ threshold: 0.12 });

  return (
    <section className="scroll-section blessing-section" id="invite-section">
      <div
        ref={cardRef}
        className={`parchment-arch-card reveal ${cardVisible ? 'is-visible' : ''}`}
      >
        <ArchCap className="card-arch-cap" />

        <div className="blessing-inner">
          <p className="shloka-hindi">{WEDDING_CONFIG.blessings.sanskritVerse}</p>
          <p className="shloka-hindi shloka-sub">{WEDDING_CONFIG.blessings.sanskritSub}</p>

          <div className="crest-wrap">
            <div className="crest-halo" aria-hidden="true" />
            <img
              src="/logo.png"
              alt={`${WEDDING_CONFIG.couple.displayNames} Monogram`}
              className="couple-crest-img"
            />
          </div>

          <p className="section-eyebrow">WITH DIVINE BLESSINGS</p>
          <h2 className="section-title blessing-title">
            {WEDDING_CONFIG.families.inviteLead}
          </h2>

          <LotusDivider className="section-divider" />

          <p className="invite-prose">{WEDDING_CONFIG.families.inviteBody}</p>

          <div className="host-badge">
            <span className="host-label">CORDIALLY INVITED BY</span>
            <p className="host-names">{WEDDING_CONFIG.families.hostLine}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
