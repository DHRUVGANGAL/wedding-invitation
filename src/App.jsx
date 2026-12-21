import React, { useState, useEffect, useRef, useCallback } from 'react';
import DoorIntro from './components/DoorIntro';
import WeddingHome from './components/WeddingHome';

const BACKGROUND_SONG_SRC = '/Ajit_Ojha_-_Mangal_Bhavan_Amangal_Haari_(mp3.pm).m4a';

function App() {
  const [doorsVisible, setDoorsVisible] = useState(true);
  const [heroRevealed, setHeroRevealed] = useState(false);
  const [isAudioOn, setIsAudioOn] = useState(false);

  const audioRef = useRef(null);
  const shouldPlayRef = useRef(false);
  const userPausedRef = useRef(false);

  const tryPlayAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsAudioOn(true);
        })
        .catch(() => {
          // Mobile browsers may block playback until a qualifying gesture completes.
          setIsAudioOn(false);
        });
    } else {
      setIsAudioOn(!audio.paused);
    }
  }, []);

  // Keep UI synced with actual media playback & handle mobile interruptions/unlocking.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handlePlay = () => setIsAudioOn(true);
    const handlePause = () => setIsAudioOn(false);

    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (!audio.paused) {
          audio.pause();
        }
      } else if (shouldPlayRef.current && !userPausedRef.current && audio.paused) {
        tryPlayAudio();
      }
    };

    const handleUnlockGesture = (event) => {
      if (event.target instanceof Element && event.target.closest('.floating-audio-btn')) {
        return;
      }
      if (shouldPlayRef.current && !userPausedRef.current && audio.paused) {
        tryPlayAudio();
      }
    };

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('ended', handlePause);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('touchend', handleUnlockGesture, { passive: true });
    window.addEventListener('click', handleUnlockGesture, { passive: true });

    return () => {
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('ended', handlePause);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('touchend', handleUnlockGesture);
      window.removeEventListener('click', handleUnlockGesture);
    };
  }, [tryPlayAudio]);

  // Prevent background scrolling while the carved haveli doors are closed
  useEffect(() => {
    if (doorsVisible && !heroRevealed) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [doorsVisible, heroRevealed]);

  const handleOpenStart = () => {
    setHeroRevealed(true);
    shouldPlayRef.current = true;
    userPausedRef.current = false;
    // Call play() synchronously inside the tap/click gesture for iOS & Android support.
    tryPlayAudio();
  };

  const handleDoorsComplete = () => {
    setDoorsVisible(false);
  };

  const handleToggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      userPausedRef.current = true;
      shouldPlayRef.current = false;
      audio.pause();
      setIsAudioOn(false);
    } else {
      userPausedRef.current = false;
      shouldPlayRef.current = true;
      tryPlayAudio();
    }
  };

  const handleReplayDoors = () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setHeroRevealed(false);
    setDoorsVisible(true);
  };

  return (
    <main className="app-container">
      <audio
        ref={audioRef}
        loop
        preload="auto"
        playsInline
        aria-hidden="true"
      >
        <source src={BACKGROUND_SONG_SRC} type="audio/mp4" />
      </audio>

      <WeddingHome
        isRevealed={heroRevealed}
        isAudioOn={isAudioOn}
        onToggleAudio={handleToggleAudio}
        onReplayDoors={handleReplayDoors}
      />

      <DoorIntro
        isOpen={doorsVisible}
        onOpenStart={handleOpenStart}
        onComplete={handleDoorsComplete}
      />
    </main>
  );
}

export default App;
