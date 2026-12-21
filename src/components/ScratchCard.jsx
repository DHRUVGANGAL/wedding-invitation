import React, { useRef, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { WEDDING_CONFIG } from '../data/weddingConfig';
import './ScratchCard.css';

export default function ScratchCard({ onRevealed }) {
  const canvasRef = useRef(null);
  const confettiCanvasRef = useRef(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const isDrawingRef = useRef(false);
  const hasRevealedRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.offsetWidth || 340;
    const height = canvas.offsetHeight || 204;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    // Rich Banarasi gold-leaf foil gradient
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, '#a67418');
    gradient.addColorStop(0.24, '#f3d88b');
    gradient.addColorStop(0.5, '#c6922c');
    gradient.addColorStop(0.76, '#fae4a6');
    gradient.addColorStop(1, '#8d5f12');

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // Diagonal brocade shimmer pattern
    ctx.strokeStyle = 'rgba(255, 250, 230, 0.28)';
    ctx.lineWidth = 1.2;
    for (let i = -height; i < width + height; i += 20) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + height, height);
      ctx.stroke();
    }

    // Subtle double gold inner border
    ctx.strokeStyle = 'rgba(110, 26, 22, 0.35)';
    ctx.lineWidth = 2;
    ctx.strokeRect(8, 8, width - 16, height - 16);

    ctx.strokeStyle = 'rgba(255, 248, 220, 0.65)';
    ctx.lineWidth = 1;
    ctx.strokeRect(12, 12, width - 24, height - 24);

    // Centered royal prompt
    ctx.fillStyle = '#4e1210';
    ctx.font = '700 13px Cinzel, Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('✦ SCRATCH TO REVEAL ✦', width / 2, height / 2 - 12);

    ctx.font = '500 11px Montserrat, sans-serif';
    ctx.fillStyle = '#632518';
    ctx.fillText('Uncover the auspicious Wedding Date', width / 2, height / 2 + 15);
  }, []);

  const getPosition = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: clientX - rect.left,
      y: clientY - rect.top,
    };
  };

  const triggerConfetti = () => {
    const canvas = confettiCanvasRef.current;
    if (!canvas) return;

    const instance = confetti.create(canvas, {
      resize: true,
      useWorker: false,
    });

    const colors = ['#c69632', '#f0c451', '#fff3c4', '#b82a2a', '#e07b24', '#f79c34'];

    instance({
      particleCount: 38,
      angle: 60,
      spread: 55,
      origin: { x: 0.06, y: 0.85 },
      colors,
      gravity: 0.9,
      scalar: 0.95,
      ticks: 180,
    });

    instance({
      particleCount: 38,
      angle: 120,
      spread: 55,
      origin: { x: 0.94, y: 0.85 },
      colors,
      gravity: 0.9,
      scalar: 0.95,
      ticks: 180,
    });

    instance({
      particleCount: 44,
      spread: 85,
      origin: { x: 0.5, y: 0.55 },
      colors,
      gravity: 0.85,
      scalar: 1,
      ticks: 190,
    });
  };

  const revealFull = () => {
    if (hasRevealedRef.current) return;
    hasRevealedRef.current = true;
    setIsRevealed(true);
    triggerConfetti();
    onRevealed?.();
  };

  const checkPercentScratched = () => {
    if (hasRevealedRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const { width, height } = canvas;
    const data = ctx.getImageData(0, 0, width, height).data;
    let transparent = 0;
    let sampled = 0;

    for (let i = 3; i < data.length; i += 64) {
      sampled++;
      if (data[i] === 0) transparent++;
    }

    if (sampled > 0 && transparent / sampled > 0.36) {
      revealFull();
    }
  };

  const scratch = (x, y) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 26, 0, Math.PI * 2);
    ctx.fill();
    checkPercentScratched();
  };

  const handleStart = (e) => {
    isDrawingRef.current = true;
    const { x, y } = getPosition(e);
    scratch(x, y);
  };

  const handleMove = (e) => {
    if (!isDrawingRef.current) return;
    if (e.cancelable) e.preventDefault();
    const { x, y } = getPosition(e);
    scratch(x, y);
  };

  const handleEnd = () => {
    isDrawingRef.current = false;
  };

  return (
    <div className="scratch-component-wrap">
      <div className="scratch-card-box">
        {/* Revealed Sacred Date Card */}
        <div className="revealed-content">
          <span className="revealed-hindi">शुभ विवाह</span>
          <span className="revealed-sub">SAVE THE WEDDING DATE</span>
          <h3 className="revealed-date">{WEDDING_CONFIG.date.fullDate}</h3>
          <p className="revealed-day">
            {WEDDING_CONFIG.date.weekday} · {WEDDING_CONFIG.venue.name}, {WEDDING_CONFIG.venue.shortCity}
          </p>
          <div className="revealed-sparkles">
            ✦ {WEDDING_CONFIG.couple.displayNames.toUpperCase()} ✦
          </div>
        </div>

        {/* Gold Leaf Scratch Overlay */}
        <canvas
          ref={canvasRef}
          className={`scratch-canvas ${isRevealed ? 'revealed-dissolve' : ''}`}
          onMouseDown={handleStart}
          onMouseMove={handleMove}
          onMouseUp={handleEnd}
          onMouseLeave={handleEnd}
          onTouchStart={handleStart}
          onTouchMove={handleMove}
          onTouchEnd={handleEnd}
        />

        {/* Contained Confetti Canvas */}
        <canvas
          ref={confettiCanvasRef}
          className="scratch-confetti-canvas"
          aria-hidden="true"
        />
      </div>

      {!isRevealed && (
        <button
          type="button"
          className="auto-reveal-btn"
          onClick={revealFull}
        >
          <span>✦</span>
          <span>Tap to Reveal Date</span>
          <span>✦</span>
        </button>
      )}
    </div>
  );
}
