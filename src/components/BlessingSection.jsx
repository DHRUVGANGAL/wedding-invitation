import React from 'react';
import { WEDDING_CONFIG } from '../data/weddingConfig';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ArchCap, LotusDivider } from './KashiOrnaments';

export default function BlessingSection() {
  const [cardRef, cardVisible] = useScrollReveal({ threshold: 0.08 });
  const card = WEDDING_CONFIG.invitationCard;

  return (
    <section className="scroll-section blessing-section" id="invite-section">
      <div
        ref={cardRef}
        className={`parchment-arch-card reveal ${cardVisible ? 'is-visible' : ''}`}
      >
        <ArchCap className="card-arch-cap" />

        <div className="blessing-inner hindi-card-inner">
          <p className="card-om">{WEDDING_CONFIG.blessings.om}</p>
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

          <div className="hindi-invite-block">
            <p className="card-salutation">{card.salutation}</p>
            <p className="card-grace-line">{card.graceLine}</p>
            <p className="card-grandparents">{card.hosts}</p>
            <p className="card-relation">{card.relationLabel}</p>

            <div className="couple-person-block">
              <h2 className="person-name">{card.bride.title}</h2>
              <p className="person-detail">{card.bride.parents}</p>
              <p className="person-residence">{card.bride.residence}</p>
            </div>

            <div className="sang-divider" aria-label="संग">
              <span className="sang-line" aria-hidden="true" />
              <span className="sang-badge">संग</span>
              <span className="sang-line" aria-hidden="true" />
            </div>

            <div className="couple-person-block">
              <h2 className="person-name">{card.groom.title}</h2>
              <p className="person-detail">{card.groom.parents}</p>
              <p className="person-detail">{card.groom.grandparents}</p>
            </div>

            <p className="card-connector">{card.unionConnector}</p>
            <h3 className="union-title">{card.unionTitle}</h3>

            <p className="card-invite-copy">
              {card.inviteLine1}
              <br />
              {card.inviteLine2}
            </p>
          </div>

          <LotusDivider className="section-divider card-family-divider" />

          <div className="family-honors-grid">
            <div className="family-honors-col">
              <h4 className="family-col-heading">{card.darshanabhilashi.heading}</h4>
              {card.darshanabhilashi.members.map((line) => (
                <p key={line} className="family-col-line">
                  {line}
                </p>
              ))}
            </div>

            <div className="family-honors-col">
              <h4 className="family-col-heading">{card.swagatotsuk.heading}</h4>
              {card.swagatotsuk.members.map((line) => (
                <p key={line} className="family-col-line">
                  {line}
                </p>
              ))}
            </div>

            <div className="family-honors-col">
              <h4 className="family-col-heading">{card.vineet.heading}</h4>
              {card.vineet.members.map((line) => (
                <p
                  key={line}
                  className={`family-col-line ${line.includes('समस्त') ? 'is-emphasis' : ''}`}
                >
                  {line}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
