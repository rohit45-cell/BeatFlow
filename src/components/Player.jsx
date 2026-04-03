import React, { useState } from 'react';
import { useMusic } from '../context/MusicContext';
import Controls from './Controls';
import ProgressBar from './ProgressBar';
import './Player.css';

const VolumeIcon = ({ level, muted }) => {
  if (muted || level === 0) return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor">
      <path d="M3 6.5v5h3l4 4v-13l-4 4H3zm11 2.5l-1.5-1.5-1.5 1.5-1.5-1.5 1.5-1.5L9.5 4.5 11 3l1.5 1.5L14 3l1.5 1.5-1.5 1.5 1.5 1.5L14 9z"/>
    </svg>
  );
  if (level < 0.5) return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor">
      <path d="M3 6.5v5h3l4 4v-13l-4 4H3zm9 2.5c0-1.1-.5-2-.5-2s1.5 1 1.5 2-.5 2-.5 2 .5-.9.5-2z"/>
    </svg>
  );
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor">
      <path d="M3 6.5v5h3l4 4v-13l-4 4H3zm9 2.5c0-1.77-1-3.29-2.5-4.08v8.17C11 13.28 12 11.77 12 9zm2.5-6.34v1.56C15.57 5.42 17 7.05 17 9s-1.43 3.57-2.5 4.78v1.56C16.68 13.85 18 11.57 18 9s-1.32-4.85-2.5-5.84z"/>
    </svg>
  );
};

const Player = () => {
  const {
    currentSong, isPlaying, toggleFavorite, favorites,
    volume, setVolume, isMuted, setIsMuted,
  } = useMusic();

  const [showVolume, setShowVolume] = useState(false);
  const isFav = favorites.includes(currentSong?.id);

  if (!currentSong) return null;

  return (
    <div className="player">
      {/* Song Info */}
      <div className="player__song-info">
        <div
          className="player__cover"
          style={{ '--c1': currentSong.color[0], '--c2': currentSong.color[1] }}
        >
          <span className="player__cover-emoji">{currentSong.emoji}</span>
          {isPlaying && (
            <div className="player__cover-pulse"/>
          )}
        </div>
        <div className="player__text">
          <div className="player__title">{currentSong.title}</div>
          <div className="player__artist">{currentSong.artist}</div>
        </div>
        <button
          className={`player__fav-btn ${isFav ? 'active' : ''}`}
          onClick={() => toggleFavorite(currentSong.id)}
          aria-label="Toggle favorite"
        >
          {isFav ? '💚' : '🤍'}
        </button>
      </div>

      {/* Main Controls */}
      <div className="player__center">
        <Controls />
        <ProgressBar />
      </div>

      {/* Volume */}
      <div className="player__volume">
        <div className="player__volume-wrapper">
          <button
            className="player__vol-btn"
            onClick={() => setIsMuted(p => !p)}
            onMouseEnter={() => setShowVolume(true)}
            aria-label="Toggle mute"
          >
            <VolumeIcon level={volume} muted={isMuted} />
          </button>
          <div
            className={`player__vol-slider-wrap ${showVolume ? 'visible' : ''}`}
            onMouseEnter={() => setShowVolume(true)}
            onMouseLeave={() => setShowVolume(false)}
          >
            <input
              type="range"
              className="player__vol-slider"
              min={0} max={1} step={0.02}
              value={isMuted ? 0 : volume}
              onChange={e => { setVolume(Number(e.target.value)); setIsMuted(false); }}
              aria-label="Volume"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Player;
