import React from 'react';
import './Footer.css';

const Footer = () => (
  <footer className="footer">
    <span>🎧 BeatFlow — Feel Every Beat</span>
    <span className="footer__sep">·</span>
    <span>Keyboard: <kbd>Space</kbd> Play/Pause · <kbd>←</kbd><kbd>→</kbd> Prev/Next · <kbd>M</kbd> Mute · <kbd>S</kbd> Shuffle</span>
  </footer>
);

export default Footer;
