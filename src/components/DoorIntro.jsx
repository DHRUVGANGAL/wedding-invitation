import React, { useState } from 'react';
import { WEDDING_CONFIG } from '../data/weddingConfig';
import { kashiAudio } from '../utils/ambientAudio';
import './DoorIntro.css';

const EMBERS = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${6 + ((i * 19) % 88)}%`,
  top: `${10 + ((i * 23) % 80)}%`,
  delay: `${(i * 0.45) % 4}s`,
  duration: `${3.6 + (i % 4) * 0.9}s`,
  size: 2.5 + (i % 3) * 1.6,
}));

export default function DoorIntro({ isOpen, onOpenStart, onComplete }) {
  const [opening, setOpening] = useState(false);

  const handleOpenDoors = () => {
    if (opening) return;
    setOpening(true);
    kashiAudio.playTempleBell();
    const audioStarted = kashiAudio.startAmbient();
    onOpenStart?.(audioStarted || kashiAudio.isPlaying);

    window.setTimeout(() => {
      setOpening(false);
      onComplete?.();
    }, 1550);
  };

  if (!isOpen) return null;

  return (
    <div
      className={`door-intro-overlay ${opening ? 'is-opening' : ''}`}
      role="dialog"
      aria-label="Open Wedding Invitation"
      aria-modal="true"
    >
      {/* Ambient crimson-sandstone wings visible on wide desktop screens */}
      <div className="door-backdrop-pattern" aria-hidden="true" />

      {/* Warm golden glow radiating from behind the opening gates */}
      <div className="door-light-bloom" aria-hidden="true" />

      {/* Centered Haveli Door Portal (Edge-to-edge on mobile, framed portal on desktop) */}
      <div className="door-portal" onClick={handleOpenDoors}>
        {/* Left Carved Lotus Door */}
        <div className="door-panel door-panel-left">
          <img
            src="/door-left.webp"
            alt=""
            className="door-image door-image-left"
            draggable={false}
          />
          <div className="door-panel-vignette" />
        </div>

        {/* Right Carved Lotus Door */}
        <div className="door-panel door-panel-right">
          <img
            src="/door-right.webp"
            alt=""
            className="door-image door-image-right"
            draggable={false}
          />
          <div className="door-panel-vignette" />
        </div>

        {/* Center Seam Gold Line */}
        <div className="door-seam" aria-hidden="true" />

        {/* Subtle Shimmering Golden Embers */}
        <div className="door-embers" aria-hidden="true">
          {EMBERS.map((e) => (
            <span
              key={e.id}
              className="door-ember"
              style={{
                left: e.left,
                top: e.top,
                width: `${e.size}px`,
                height: `${e.size}px`,
                animationDelay: e.delay,
                animationDuration: e.duration,
              }}
            />
          ))}
        </div>

        {/* Top Sacred Invocation Ribbon */}
        <div className="door-top-caption" aria-hidden="true">
          <span>{WEDDING_CONFIG.blessings.invocation}</span>
        </div>

        {/* Central Interactive Brass & Crimson Seal */}
        <button
          type="button"
          className="door-seal-btn"
          onClick={(e) => {
            e.stopPropagation();
            handleOpenDoors();
          }}
          aria-label="Tap to open wedding invitation doors"
        >
          <span className="door-seal-ring" />
          <span className="door-seal-inner">
            <span className="door-seal-hindi">शुभ विवाह</span>
            <span className="door-seal-monogram">{WEDDING_CONFIG.couple.monogram}</span>
            <span className="door-seal-date">{WEDDING_CONFIG.date.shortDate}</span>
            <span className="door-seal-cta">Tap to Open</span>
          </span>
        </button>

        {/* Subtle bottom hint */}
        <div className="door-bottom-hint" aria-hidden="true">
          <span className="hint-line" />
          <span>{WEDDING_CONFIG.couple.displayNames}</span>
          <span className="hint-line" />
        </div>
      </div>
    </div>
  );
}
