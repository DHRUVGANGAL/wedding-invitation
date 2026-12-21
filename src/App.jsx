import React, { useState, useEffect } from 'react';
import { kashiAudio } from './utils/ambientAudio';
import DoorIntro from './components/DoorIntro';
import WeddingHome from './components/WeddingHome';

function App() {
  const [doorsVisible, setDoorsVisible] = useState(true);
  const [heroRevealed, setHeroRevealed] = useState(false);
  const [isAudioOn, setIsAudioOn] = useState(false);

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

  const handleOpenStart = (audioStarted) => {
    setHeroRevealed(true);
    setIsAudioOn(Boolean(audioStarted));
  };

  const handleDoorsComplete = () => {
    setDoorsVisible(false);
  };

  const handleToggleAudio = () => {
    const active = kashiAudio.toggle();
    setIsAudioOn(active);
  };

  const handleReplayDoors = () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setHeroRevealed(false);
    setDoorsVisible(true);
  };

  return (
    <main className="app-container">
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
