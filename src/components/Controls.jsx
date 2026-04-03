import React from 'react';
import { useMusic } from '../context/MusicContext';
import './Controls.css';

const Icons = {
  Prev: () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
      <path d="M4 4h2v12H4V4zm3 6l9-6v12L7 10z"/>
    </svg>
  ),
  Next: () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
      <path d="M16 4h-2v12h2V4zm-3 6L4 4v12l9-6z"/>
    </svg>
  ),
  Play: () => (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="currentColor">
      <path d="M6 4l14 7-14 7V4z"/>
    </svg>
  ),
  Pause: () => (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="currentColor">
      <path d="M6 4h3v14H6V4zm7 0h3v14h-3V4z"/>
    </svg>
  ),
  Shuffle: () => (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor">
      <path d="M11.5 3l3.5 3-3.5 3V7H10c-.8 0-1.5.5-2 1.3L6.5 11C5.8 12.3 4.5 13 3 13H2v-2h1c.8 0 1.5-.5 2-1.3L6.5 7C7.2 5.7 8.5 5 10 5h1.5V3zM11.5 10v-1.5l3.5 3-3.5 3V13H10c-1.5 0-2.8-.7-3.5-2L5 9.3C4.5 8.5 3.8 8 3 8H2V6h1c1.5 0 2.8.7 3.5 2L8 10.7c.5.8 1.2 1.3 2 1.3h1.5z"/>
    </svg>
  ),
  Repeat: () => (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor">
      <path d="M3 7h10V5l4 4-4 4v-2H5v3H3V7zm12 4H5v2l-4-4 4-4v2h10V7z"/>
    </svg>
  ),
  RepeatOne: () => (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor">
      <path d="M3 7h10V5l4 4-4 4v-2H5v3H3V7zm12 4H5v2l-4-4 4-4v2h10V7z M8 11V8H7l-1 .5v.5h1v2H8z"/>
    </svg>
  ),
};

const Controls = () => {
  const { isPlaying, togglePlay, playNext, playPrev, isShuffled, setIsShuffled, repeatMode, cycleRepeat, isLoading } = useMusic();

  return (
    <div className="controls">
      <button
        className={`controls__btn controls__btn--sm ${isShuffled ? 'active' : ''}`}
        onClick={() => setIsShuffled(p => !p)}
        title="Shuffle (S)"
        aria-label="Shuffle"
      >
        <Icons.Shuffle />
        {isShuffled && <span className="controls__btn-dot"/>}
      </button>

      <button className="controls__btn controls__btn--md" onClick={playPrev} title="Previous (←)" aria-label="Previous">
        <Icons.Prev />
      </button>

      <button
        className={`controls__btn controls__btn--play ${isLoading ? 'loading' : ''}`}
        onClick={togglePlay}
        title="Play/Pause (Space)"
        aria-label={isPlaying ? 'Pause' : 'Play'}
      >
        {isLoading ? (
          <div className="controls__spinner"/>
        ) : isPlaying ? (
          <Icons.Pause />
        ) : (
          <Icons.Play />
        )}
      </button>

      <button className="controls__btn controls__btn--md" onClick={playNext} title="Next (→)" aria-label="Next">
        <Icons.Next />
      </button>

      <button
        className={`controls__btn controls__btn--sm ${repeatMode !== 'none' ? 'active' : ''}`}
        onClick={cycleRepeat}
        title={`Repeat: ${repeatMode}`}
        aria-label="Repeat"
      >
        {repeatMode === 'one' ? <Icons.RepeatOne /> : <Icons.Repeat />}
        {repeatMode !== 'none' && <span className="controls__btn-dot"/>}
      </button>
    </div>
  );
};

export default Controls;
