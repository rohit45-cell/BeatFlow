import React from 'react';
import { useMusic } from '../context/MusicContext';
import SongCard from '../components/SongCard';
import './Home.css';

const FeaturedCard = ({ song, index }) => {
  const { playSong, songs, currentSong, isPlaying } = useMusic();
  const isActive = currentSong?.id === song.id;
  const songIndex = songs.findIndex(s => s.id === song.id);

  return (
    <div
      className={`featured-card ${isActive ? 'active' : ''}`}
      onClick={() => playSong(songIndex)}
      style={{ '--c1': song.color[0], '--c2': song.color[1] }}
      role="button" tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && playSong(songIndex)}
      aria-label={`Play ${song.title}`}
    >
      <div className="featured-card__bg" />
      <div className="featured-card__emoji">{song.emoji}</div>
      <div className="featured-card__info">
        <div className="featured-card__genre">{song.genre}</div>
        <div className="featured-card__title">{song.title}</div>
        <div className="featured-card__artist">{song.artist}</div>
      </div>
      <div className="featured-card__play-icon">
        {isActive && isPlaying ? (
          <div className="eq-mini">
            <span/><span/><span/>
          </div>
        ) : (
          <svg width="18" height="18" viewBox="0 0 18 18" fill="white">
            <path d="M5 3.5l11 5.5-11 5.5V3.5z"/>
          </svg>
        )}
      </div>
    </div>
  );
};

const Home = () => {
  const { songs, filteredSongs, searchQuery, favoriteSongs, recentSongs } = useMusic();

  const featured = songs.slice(0, 6);

  return (
    <main className="home">
      {/* Hero */}
      <section className="home__hero">
        <div className="home__hero-text">
          <h1 className="home__hero-title">
            <span>Feel</span>
            <span className="home__hero-accent"> Every</span>
            <span> Beat</span>
          </h1>
          <p className="home__hero-sub">Your personal music universe. Play, discover, vibe.</p>
        </div>
        <div className="home__hero-visual">
          <div className="vinyl">
            <div className="vinyl__disc">
              <div className="vinyl__center"/>
              <div className="vinyl__rings"/>
            </div>
          </div>
        </div>
      </section>

      {/* Search-active view */}
      {searchQuery ? (
        <section className="home__section">
          <div className="home__section-header">
            <h2 className="home__section-title">Search Results</h2>
            <span className="home__section-count">{filteredSongs.length} songs</span>
          </div>
          <div className="home__song-list">
            {filteredSongs.length === 0 ? (
              <div className="home__empty">
                <span>🔍</span>
                <p>No songs found for "<strong>{searchQuery}</strong>"</p>
              </div>
            ) : (
              filteredSongs.map(song => <SongCard key={song.id} song={song} />)
            )}
          </div>
        </section>
      ) : (
        <>
          {/* Featured */}
          <section className="home__section">
            <div className="home__section-header">
              <h2 className="home__section-title">✨ Featured</h2>
            </div>
            <div className="home__featured-grid">
              {featured.map((song, i) => (
                <FeaturedCard key={song.id} song={song} index={i} />
              ))}
            </div>
          </section>

          {/* Recently Played */}
          {recentSongs.length > 0 && (
            <section className="home__section">
              <div className="home__section-header">
                <h2 className="home__section-title">⏱ Recently Played</h2>
              </div>
              <div className="home__song-list">
                {recentSongs.map(song => <SongCard key={song.id} song={song} />)}
              </div>
            </section>
          )}

          {/* Favorites */}
          {favoriteSongs.length > 0 && (
            <section className="home__section">
              <div className="home__section-header">
                <h2 className="home__section-title">💚 Your Favorites</h2>
                <span className="home__section-count">{favoriteSongs.length} songs</span>
              </div>
              <div className="home__song-list">
                {favoriteSongs.map(song => <SongCard key={song.id} song={song} />)}
              </div>
            </section>
          )}

          {/* All Songs */}
          <section className="home__section">
            <div className="home__section-header">
              <h2 className="home__section-title">🎵 All Songs</h2>
              <span className="home__section-count">{songs.length} songs</span>
            </div>
            <div className="home__song-list">
              {songs.map(song => <SongCard key={song.id} song={song} />)}
            </div>
          </section>
        </>
      )}
    </main>
  );
};

export default Home;
