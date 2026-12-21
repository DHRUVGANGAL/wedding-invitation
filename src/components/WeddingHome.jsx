import React, { useEffect, useState } from 'react';
import HeroSection from './HeroSection';
import BlessingSection from './BlessingSection';
import CountdownAndReveal from './CountdownAndReveal';
import EventsTimeline from './EventsTimeline';
import VenueSection from './VenueSection';
import CalendarModal from './CalendarModal';
import FooterSection from './FooterSection';
import './WeddingHome.css';

export default function WeddingHome({
  isRevealed,
  isAudioOn,
  onToggleAudio,
  onReplayDoors,
}) {
  const [showCalendarModal, setShowCalendarModal] = useState(false);
  const [showNavPill, setShowNavPill] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowNavPill(window.scrollY > window.innerHeight * 0.55);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToInvite = () => {
    const target = document.getElementById('invite-section');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="wedding-shell">
      {/* Floating Speaker Icon Toggle (Top Right) */}
      {isRevealed && (
        <button
          type="button"
          className={`floating-audio-btn ${isAudioOn ? 'is-playing' : ''}`}
          onClick={onToggleAudio}
          aria-label={isAudioOn ? 'Mute background song' : 'Play background song'}
          title={isAudioOn ? 'Mute' : 'Unmute'}
        >
          {isAudioOn ? (
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <line x1="23" y1="9" x2="17" y2="15" />
              <line x1="17" y1="9" x2="23" y2="15" />
            </svg>
          )}
        </button>
      )}

      {/* Floating Bottom Quick-Navigation Pill */}
      <nav
        className={`floating-nav-pill ${isRevealed && showNavPill ? 'is-visible' : ''}`}
        aria-label="Wedding sections"
      >
        <a href="#invite-section">Invite</a>
        <a href="#save-date-section">Date</a>
        <a href="#events-section">Events</a>
        <a href="#venue-section">Venue</a>
      </nav>

      {/* Parallax Kashi Dawn Hero */}
      <HeroSection isRevealed={isRevealed} onExplore={scrollToInvite} />

      {/* Warm Banarasi Parchment Scroll */}
      <div className="scroll-body">
        <BlessingSection />
        <CountdownAndReveal onOpenCalendar={() => setShowCalendarModal(true)} />
        <EventsTimeline />
        <VenueSection onOpenCalendar={() => setShowCalendarModal(true)} />
      </div>

      {/* Dusk Ghats Closing Footer */}
      <FooterSection onReplayDoors={onReplayDoors} />

      {/* Google / Apple Calendar Modal */}
      <CalendarModal
        isOpen={showCalendarModal}
        onClose={() => setShowCalendarModal(false)}
      />
    </div>
  );
}
