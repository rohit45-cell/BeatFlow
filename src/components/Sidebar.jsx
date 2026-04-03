import React, { useRef, useEffect } from 'react';
import { useMusic } from '../context/MusicContext';
import SongCard from './SongCard';
import './Sidebar.css';

const SearchIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" opacity="0.5">
    <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.868-3.834zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z"/>
  </svg>
);

const Sidebar = () => {
  const {
    filteredSongs, favoriteSongs, recentSongs,
    searchQuery, setSearchQuery,
    isSidebarOpen, setIsSidebarOpen,
  } = useMusic();

  const searchRef = useRef(null);

  useEffect(() => {
    if (isSidebarOpen && searchRef.current) searchRef.current.focus();
  }, [isSidebarOpen]);

  return (
    <>
      {/* Overlay */}
      {isSidebarOpen && (
        <div className="sidebar-overlay" onClick={() => setIsSidebarOpen(false)} />
      )}

      <aside className={`sidebar ${isSidebarOpen ? 'open' : ''}`}>
        {/* Search */}
        <div className="sidebar__search">
          <SearchIcon />
          <input
            ref={searchRef}
            className="sidebar__search-input"
            type="text"
            placeholder="Search songs, artists..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            aria-label="Search"
          />
          {searchQuery && (
            <button className="sidebar__search-clear" onClick={() => setSearchQuery('')} aria-label="Clear search">
              ✕
            </button>
          )}
        </div>

        <div className="sidebar__content">
          {/* Search Results or Default Sections */}
          {searchQuery ? (
            <div className="sidebar__section">
              <div className="sidebar__section-header">
                <span className="sidebar__section-title">Results</span>
                <span className="sidebar__section-count">{filteredSongs.length}</span>
              </div>
              <div className="sidebar__list">
                {filteredSongs.length === 0 ? (
                  <div className="sidebar__empty">
                    <span>🔍</span>
                    <p>No songs found</p>
                  </div>
                ) : (
                  filteredSongs.map(song => (
                    <SongCard key={song.id} song={song} compact />
                  ))
                )}
              </div>
            </div>
          ) : (
            <>
              {/* Recently Played */}
              {recentSongs.length > 0 && (
                <div className="sidebar__section">
                  <div className="sidebar__section-header">
                    <span className="sidebar__section-title">⏱ Recently Played</span>
                    <span className="sidebar__section-count">{recentSongs.length}</span>
                  </div>
                  <div className="sidebar__list">
                    {recentSongs.map(song => (
                      <SongCard key={song.id} song={song} compact />
                    ))}
                  </div>
                </div>
              )}

              {/* Favorites */}
              {favoriteSongs.length > 0 && (
                <div className="sidebar__section">
                  <div className="sidebar__section-header">
                    <span className="sidebar__section-title">💚 Favorites</span>
                    <span className="sidebar__section-count">{favoriteSongs.length}</span>
                  </div>
                  <div className="sidebar__list">
                    {favoriteSongs.map(song => (
                      <SongCard key={song.id} song={song} compact />
                    ))}
                  </div>
                </div>
              )}

              {/* All Songs */}
              <div className="sidebar__section">
                <div className="sidebar__section-header">
                  <span className="sidebar__section-title">🎵 All Songs</span>
                  <span className="sidebar__section-count">{filteredSongs.length}</span>
                </div>
                <div className="sidebar__list">
                  {filteredSongs.map(song => (
                    <SongCard key={song.id} song={song} compact />
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
