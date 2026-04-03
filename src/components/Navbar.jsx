import React from 'react';
import { useMusic } from '../context/MusicContext';
import './Navbar.css';

const BeatFlowLogo = () => (
  <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="18" cy="18" r="17" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="3 2" opacity="0.4"/>
    <circle cx="18" cy="18" r="10" fill="var(--accent)" opacity="0.15"/>
    {/* Headphone arc */}
    <path d="M10 18 C10 12.48 13.58 8 18 8 C22.42 8 26 12.48 26 18" stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round" fill="none"/>
    {/* Left ear cup */}
    <rect x="8" y="17" width="5" height="7" rx="2.5" fill="var(--accent)"/>
    {/* Right ear cup */}
    <rect x="23" y="17" width="5" height="7" rx="2.5" fill="var(--accent)"/>
    {/* Sound wave */}
    <path d="M14 23 Q15 20 16 23 Q17 26 18 23 Q19 20 20 23 Q21 26 22 23" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.7"/>
  </svg>
);

const Navbar = () => {
  const { isDarkMode, setIsDarkMode, setIsSidebarOpen, isSidebarOpen } = useMusic();

  return (
    <nav className="navbar">
      <div className="navbar__left">
        <button className="navbar__menu-btn" onClick={() => setIsSidebarOpen(p => !p)} aria-label="Toggle menu">
          <span className={`hamburger ${isSidebarOpen ? 'open' : ''}`}>
            <span/><span/><span/>
          </span>
        </button>
        <div className="navbar__brand">
          <BeatFlowLogo />
          <div className="navbar__brand-text">
            <span className="navbar__brand-name">BeatFlow</span>
            <span className="navbar__brand-tagline">Feel Every Beat</span>
          </div>
        </div>
      </div>

      <div className="navbar__right">
        <button
          className="navbar__theme-btn"
          onClick={() => setIsDarkMode(p => !p)}
          aria-label="Toggle theme"
        >
          <span className="theme-icon">{isDarkMode ? '☀️' : '🌙'}</span>
          <span className="theme-label">{isDarkMode ? 'Light' : 'Dark'}</span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
