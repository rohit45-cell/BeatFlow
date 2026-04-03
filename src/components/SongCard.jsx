import React from 'react';
import { useMusic } from '../context/MusicContext';
import { formatTime } from '../assets/songs/songData';
import './SongCard.css';

const SongCard = ({ song, index, showIndex = false, compact = false }) => {
  const { currentSong, isPlaying, playSong, toggleFavorite, favorites, songs } = useMusic();

  const isActive = currentSong?.id === song.id;
  const isFav = favorites.includes(song.id);
  const songIndex = songs.findIndex(s => s.id === song.id);

  const handlePlay = () => {
    if (isActive) return;
    playSong(songIndex);
  };

  return (
    <div
      className={`song-card ${isActive ? 'active' : ''} ${compact ? 'compact' : ''}`}
      onClick={handlePlay}
      role="button"
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && handlePlay()}
      aria-label={`Play ${song.title} by ${song.artist}`}
    >
      {/* Cover Art */}
      <div className="song-card__cover" style={{ '--c1': song.color[0], '--c2': song.color[1] }}>
        <span className="song-card__emoji">{song.emoji}</span>
        {isActive && (
          <div className="song-card__playing-overlay">
            {isPlaying ? (
              <div className="equalizer">
                <span/><span/><span/><span/>
              </div>
            ) : (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="white">
                <path d="M6 4l12 6-12 6V4z"/>
              </svg>
            )}
          </div>
        )}
      </div>

      {/* Info */}
      <div className="song-card__info">
        <div className="song-card__title">{song.title}</div>
        <div className="song-card__artist">{song.artist}</div>
        {!compact && <div className="song-card__meta"><span className="song-card__genre">{song.genre}</span></div>}
      </div>

      {/* Actions */}
      <div className="song-card__actions">
        {!compact && <span className="song-card__duration">{formatTime(song.duration)}</span>}
        <button
          className={`song-card__fav-btn ${isFav ? 'active' : ''}`}
          onClick={e => { e.stopPropagation(); toggleFavorite(song.id); }}
          aria-label={isFav ? 'Remove from favorites' : 'Add to favorites'}
        >
          {isFav ? '💚' : '🤍'}
        </button>
      </div>
    </div>
  );
};

export default SongCard;
