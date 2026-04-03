import React, { useRef } from 'react';
import { useMusic } from '../context/MusicContext';
import { formatTime } from '../assets/songs/songData';
import './ProgressBar.css';

const ProgressBar = () => {
  const { currentTime, duration, seekTo } = useMusic();
  const barRef = useRef(null);

  const progress = duration ? (currentTime / duration) * 100 : 0;

  const handleClick = (e) => {
    const rect = barRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const ratio = Math.max(0, Math.min(1, x / rect.width));
    seekTo(ratio * duration);
  };

  const handleMouseMove = (e) => {
    if (e.buttons !== 1) return;
    const rect = barRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const ratio = Math.max(0, Math.min(1, x / rect.width));
    seekTo(ratio * duration);
  };

  const handleTouchMove = (e) => {
    const touch = e.touches[0];
    const rect = barRef.current.getBoundingClientRect();
    const x = touch.clientX - rect.left;
    const ratio = Math.max(0, Math.min(1, x / rect.width));
    seekTo(ratio * duration);
  };

  return (
    <div className="progress-bar">
      <span className="progress-bar__time">{formatTime(currentTime)}</span>
      <div
        className="progress-bar__track"
        ref={barRef}
        onClick={handleClick}
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
        role="slider"
        aria-valuenow={currentTime}
        aria-valuemin={0}
        aria-valuemax={duration}
        aria-label="Seek position"
        tabIndex={0}
      >
        <div className="progress-bar__fill" style={{ width: `${progress}%` }}>
          <div className="progress-bar__thumb" />
        </div>
        <div className="progress-bar__bg" />
      </div>
      <span className="progress-bar__time">{formatTime(duration)}</span>
    </div>
  );
};

export default ProgressBar;
