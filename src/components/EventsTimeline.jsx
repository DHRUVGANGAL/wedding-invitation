import React from 'react';
import { WEDDING_CONFIG } from '../data/weddingConfig';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ArchCap, DiyaIcon, EventIcon, LotusDivider } from './KashiOrnaments';

function EventCard({ event, index }) {
  const [ref, visible] = useScrollReveal({ threshold: 0.12 });

  return (
    <article
      ref={ref}
      className={`timeline-item reveal reveal-delay-${(index % 3) + 1} ${visible ? 'is-visible' : ''} ${event.featured ? 'is-featured' : ''}`}
    >
      <div className="timeline-marker" aria-hidden="true">
        <span className="timeline-diya-wrap">
          <DiyaIcon size={22} />
        </span>
      </div>

      <div className="event-arch-card">
        <ArchCap className="event-arch-cap" />

        <div className="event-card-top">
          <div className="event-icon-badge">
            <EventIcon type={event.icon} />
          </div>
          <div className="event-title-group">
            <span className="event-hindi">{event.hindi}</span>
            <h3 className="event-title">{event.title}</h3>
          </div>
          {event.featured && <span className="event-featured-tag">Main Ceremony</span>}
        </div>

        <div className="event-meta-grid">
          <div className="event-meta-pill">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            <span>{event.date}</span>
          </div>
          <div className="event-meta-pill">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="9" />
              <polyline points="12 7 12 12 15.5 14" />
            </svg>
            <span>{event.time}</span>
          </div>
        </div>

        <p className="event-description">{event.description}</p>

        <div className="event-footer-info">
          <p className="event-venue-text">
            <strong>Venue:</strong> {event.venue}
          </p>
          <p className="event-attire-text">
            <strong>Attire:</strong> {event.attire}
          </p>
        </div>

        {event.showDirections && (
          <a
            href={WEDDING_CONFIG.venue.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="event-map-link"
          >
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>Open Era The Wedding Palace in Maps</span>
          </a>
        )}
      </div>
    </article>
  );
}

export default function EventsTimeline() {
  const [headerRef, headerVisible] = useScrollReveal({ threshold: 0.12 });

  return (
    <section className="scroll-section events-section" id="events-section">
      <div
        ref={headerRef}
        className={`section-header reveal ${headerVisible ? 'is-visible' : ''}`}
      >
        <p className="section-eyebrow">उत्सव एवं कार्यक्रम · CELEBRATIONS</p>
        <h2 className="section-title">The Wedding Itinerary</h2>
        <p className="section-subtitle">
          Join us across every sacred ritual as we celebrate love, tradition, and togetherness.
        </p>
        <LotusDivider className="section-divider" />
      </div>

      <div className="timeline-track">
        <div className="timeline-line" aria-hidden="true" />
        {WEDDING_CONFIG.events.map((event, idx) => (
          <EventCard key={event.id} event={event} index={idx} />
        ))}
      </div>
    </section>
  );
}
