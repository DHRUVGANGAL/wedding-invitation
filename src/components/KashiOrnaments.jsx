import React from 'react';

export function LotusDivider({ className = '', tone = 'gold' }) {
  const stroke = tone === 'light' ? 'rgba(255, 240, 200, 0.85)' : '#b68428';
  const fill = tone === 'light' ? '#f6d887' : '#c69632';

  return (
    <div className={`kashi-divider ${className}`} aria-hidden="true">
      <span className="kashi-divider-line" style={{ background: `linear-gradient(90deg, transparent, ${stroke})` }} />
      <svg viewBox="0 0 64 28" width="54" height="24" fill="none">
        <path
          d="M32 3C29.2 8.2 26.8 12.6 26.8 16.5C26.8 19.8 29.1 22.4 32 22.4C34.9 22.4 37.2 19.8 37.2 16.5C37.2 12.6 34.8 8.2 32 3Z"
          fill={fill}
          fillOpacity="0.22"
          stroke={stroke}
          strokeWidth="1.4"
        />
        <path
          d="M27.4 18.6C23.5 17.5 19.8 14.3 17.5 10.2C18.6 15.6 21.8 20.6 27.6 22.1"
          fill={fill}
          fillOpacity="0.18"
          stroke={stroke}
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <path
          d="M36.6 18.6C40.5 17.5 44.2 14.3 46.5 10.2C45.4 15.6 42.2 20.6 36.4 22.1"
          fill={fill}
          fillOpacity="0.18"
          stroke={stroke}
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <path
          d="M22.2 22.4C18.8 22.4 14.6 21.2 11 18.6C13.6 23.1 18.2 25.1 24.4 24.4"
          stroke={stroke}
          strokeWidth="1.15"
          strokeLinecap="round"
        />
        <path
          d="M41.8 22.4C45.2 22.4 49.4 21.2 53 18.6C50.4 23.1 45.8 25.1 39.6 24.4"
          stroke={stroke}
          strokeWidth="1.15"
          strokeLinecap="round"
        />
        <circle cx="32" cy="17.2" r="2" fill={fill} />
        <circle cx="6" cy="21" r="1.6" fill={fill} />
        <circle cx="58" cy="21" r="1.6" fill={fill} />
      </svg>
      <span className="kashi-divider-line" style={{ background: `linear-gradient(90deg, ${stroke}, transparent)` }} />
    </div>
  );
}

export function ArchCap({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 360 54"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0 54C28 54 44 38 68 32C94 25.5 112 31 132 22C152 13 166 5 180 2C194 5 208 13 228 22C248 31 266 25.5 292 32C316 38 332 54 360 54"
        stroke="url(#kashiGoldGrad)"
        strokeWidth="2.2"
      />
      <path
        d="M16 54C42 54 56 42 78 36.5C101 30.8 117 35.8 136 27.6C154 19.6 167 12.2 180 9.4C193 12.2 206 19.6 224 27.6C243 35.8 259 30.8 282 36.5C304 42 318 54 344 54"
        stroke="url(#kashiGoldGrad)"
        strokeWidth="1"
        strokeOpacity="0.55"
      />
      <circle cx="180" cy="2" r="2.6" fill="#c69632" />
      <defs>
        <linearGradient id="kashiGoldGrad" x1="0" y1="0" x2="360" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#c69632" stopOpacity="0.15" />
          <stop offset="0.5" stopColor="#b68428" stopOpacity="0.95" />
          <stop offset="1" stopColor="#c69632" stopOpacity="0.15" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function DiyaIcon({ size = 20, className = '' }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M14 3.5C12.2 6.8 10.6 8.9 10.6 11.2C10.6 13.1 12.1 14.6 14 14.6C15.9 14.6 17.4 13.1 17.4 11.2C17.4 8.9 15.8 6.8 14 3.5Z"
        fill="#f0a830"
        stroke="#c85417"
        strokeWidth="1.2"
      />
      <path
        d="M14 7.5C13 9.4 12.4 10.4 12.4 11.5C12.4 12.4 13.1 13.1 14 13.1C14.9 13.1 15.6 12.4 15.6 11.5C15.6 10.4 15 9.4 14 7.5Z"
        fill="#fff3c4"
      />
      <path
        d="M4.5 17.2H23.5C22.7 21.3 19.2 24 14 24C8.8 24 5.3 21.3 4.5 17.2Z"
        fill="#7a1c1c"
        stroke="#c69632"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M7.5 19.8C10.5 21.2 17.5 21.2 20.5 19.8" stroke="#e7c670" strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
}

export function EventIcon({ type = 'agni' }) {
  switch (type) {
    case 'scroll':
      return (
        <svg viewBox="0 0 36 36" width="26" height="26" fill="none" aria-hidden="true">
          <rect x="9" y="8" width="18" height="20" rx="2.5" fill="#f0a830" fillOpacity="0.22" stroke="#7a1c1c" strokeWidth="1.5" />
          <path d="M13 13.5H23M13 18H23M13 22.5H19" stroke="#7a1c1c" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="18" cy="8" r="2.2" fill="#c85417" stroke="#e7c670" strokeWidth="0.9" />
          <path d="M13 28C13 29.4 15.2 30.2 18 30.2C20.8 30.2 23 29.4 23 28" stroke="#c69632" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    case 'marigold':
      return (
        <svg viewBox="0 0 36 36" width="26" height="26" fill="none" aria-hidden="true">
          <circle cx="18" cy="18" r="11" fill="#f0a830" fillOpacity="0.22" stroke="#c85417" strokeWidth="1.4" />
          <path d="M18 7C20.2 10.5 20.2 14.5 18 18C15.8 14.5 15.8 10.5 18 7Z" fill="#e07b24" />
          <path d="M18 29C20.2 25.5 20.2 21.5 18 18C15.8 21.5 15.8 25.5 18 29Z" fill="#e07b24" />
          <path d="M7 18C10.5 15.8 14.5 15.8 18 18C14.5 20.2 10.5 20.2 7 18Z" fill="#f0a830" />
          <path d="M29 18C25.5 15.8 21.5 15.8 18 18C21.5 20.2 25.5 20.2 29 18Z" fill="#f0a830" />
          <circle cx="18" cy="18" r="3.2" fill="#7a1c1c" stroke="#e7c670" strokeWidth="1" />
        </svg>
      );
    case 'tabla':
      return (
        <svg viewBox="0 0 36 36" width="26" height="26" fill="none" aria-hidden="true">
          <path d="M12 24V12.5L26 9.5V21" stroke="#7a1c1c" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="9.5" cy="24" r="3.5" fill="#f0a830" stroke="#7a1c1c" strokeWidth="1.5" />
          <circle cx="23.5" cy="21" r="3.5" fill="#e07b24" stroke="#7a1c1c" strokeWidth="1.5" />
          <path d="M12 16.5L26 13.5" stroke="#c69632" strokeWidth="1.3" />
        </svg>
      );
    case 'kalash':
      return (
        <svg viewBox="0 0 36 36" width="26" height="26" fill="none" aria-hidden="true">
          <path d="M13 13.5H23L21.5 16.5C25 18 26.8 21.2 25.8 24.8C24.8 28.2 21.8 29.8 18 29.8C14.2 29.8 11.2 28.2 10.2 24.8C9.2 21.2 11 18 14.5 16.5L13 13.5Z" fill="#f0a830" fillOpacity="0.28" stroke="#7a1c1c" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M18 13.5C18 9.8 16 7.5 18 5.2C20 7.5 18 9.8 18 13.5Z" fill="#c85417" />
          <path d="M14 13.5C12.2 11.5 10.6 10.8 9 11.2C10 13.2 11.8 14 14 13.5Z" fill="#3a6b48" />
          <path d="M22 13.5C23.8 11.5 25.4 10.8 27 11.2C26 13.2 24.2 14 22 13.5Z" fill="#3a6b48" />
          <circle cx="18" cy="23" r="2.1" fill="#7a1c1c" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 36 36" width="26" height="26" fill="none" aria-hidden="true">
          <path d="M18 5C14.5 10.4 11.8 13.4 11.8 17.5C11.8 21 14.6 23.6 18 23.6C21.4 23.6 24.2 21 24.2 17.5C24.2 13.4 21.5 10.4 18 5Z" fill="#e07b24" fillOpacity="0.88" stroke="#7a1c1c" strokeWidth="1.3" />
          <path d="M18 11.5C16.2 14.4 15 16 15 18C15 19.8 16.4 21.1 18 21.1C19.6 21.1 21 19.8 21 18C21 16 19.8 14.4 18 11.5Z" fill="#fff0b5" />
          <path d="M8.5 26H27.5L25 30H11L8.5 26Z" fill="#7a1c1c" stroke="#c69632" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M11 26L25 22.5M25 26L11 22.5" stroke="#c69632" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
  }
}
