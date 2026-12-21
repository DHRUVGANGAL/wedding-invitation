import React from 'react';
import appleLogo from '../assets/apple-logo-svgrepo-com.svg';
import { WEDDING_CONFIG } from '../data/weddingConfig';

export default function CalendarModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const openGoogleCalendar = () => {
    const title = encodeURIComponent(
      `${WEDDING_CONFIG.couple.displayNames}'s Wedding (Shubh Vivah)`
    );
    const details = encodeURIComponent(
      `With the blessings of Baba Vishwanath and Maa Ganga, join us in celebrating the wedding of ${WEDDING_CONFIG.couple.displayNames}.`
    );
    const location = encodeURIComponent(WEDDING_CONFIG.venue.fullAddress);
    const dates = `${WEDDING_CONFIG.date.calendarStartUTC}/${WEDDING_CONFIG.date.calendarEndUTC}`;
    const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${dates}&details=${details}&location=${location}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    onClose();
  };

  const downloadAppleCalendar = () => {
    const icsData = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'PRODID:-//Sakshi and Ikshit//Wedding//EN',
      'BEGIN:VEVENT',
      'UID:sakshi-ikshit-wedding-20270215@wedding.invite',
      'DTSTAMP:20261221T120000Z',
      `DTSTART:${WEDDING_CONFIG.date.calendarStartUTC}`,
      `DTEND:${WEDDING_CONFIG.date.calendarEndUTC}`,
      `SUMMARY:${WEDDING_CONFIG.couple.displayNames} - Shubh Vivah`,
      `DESCRIPTION:Join us in celebrating the wedding of ${WEDDING_CONFIG.couple.displayNames}.`,
      `LOCATION:${WEDDING_CONFIG.venue.fullAddress}`,
      'STATUS:CONFIRMED',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([icsData], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    const url = window.URL.createObjectURL(blob);
    link.href = url;
    link.setAttribute('download', 'Sakshi-Ikshit-Wedding-15-Feb-2027.ics');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => window.URL.revokeObjectURL(url), 1000);
    onClose();
  };

  return (
    <div
      className="calendar-modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Add wedding date to calendar"
    >
      <div className="calendar-modal-card" onClick={(e) => e.stopPropagation()}>
        <h3 className="calendar-modal-title">Save the Wedding Date</h3>
        <p className="calendar-modal-sub">
          {WEDDING_CONFIG.date.dayAndDate} · {WEDDING_CONFIG.venue.name}
        </p>

        <div className="calendar-modal-options">
          <button
            type="button"
            className="calendar-option-btn"
            onClick={openGoogleCalendar}
          >
            <span className="cal-opt-icon">
              <svg viewBox="0 0 24 24" width="22" height="22">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
              </svg>
            </span>
            <div className="cal-opt-text">
              <strong>Google Calendar</strong>
              <span>Android, Chrome &amp; Web</span>
            </div>
          </button>

          <button
            type="button"
            className="calendar-option-btn"
            onClick={downloadAppleCalendar}
          >
            <span className="cal-opt-icon">
              <img src={appleLogo} alt="" width="22" height="22" />
            </span>
            <div className="cal-opt-text">
              <strong>Apple / Outlook (.ics)</strong>
              <span>iPhone, iPad, Mac &amp; Desktop</span>
            </div>
          </button>
        </div>

        <button type="button" className="calendar-modal-close" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}
