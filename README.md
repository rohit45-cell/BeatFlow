# 🎧 BeatFlow - Feel Every Beat

A modern, fully functional music player web app built with React JS.

## ✨ Features

- 🎵 Play / Pause / Next / Previous controls
- ⏱ Progress bar with seek functionality
- 🔊 Volume control with mute toggle
- 🔀 Shuffle mode
- 🔁 Repeat modes (None / All / One)
- 💚 Favorite songs (stored in localStorage)
- ⏱ Recently played songs
- 🔍 Search songs by name, artist, or genre
- 🌙 Dark / Light mode toggle
- ⌨️ Keyboard shortcuts
- 📱 Fully responsive (mobile, tablet, desktop)
- 🎨 Glassmorphism UI with animated background
- 🔔 Toast notifications on song change

## ⌨️ Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `Space` | Play / Pause |
| `←` | Previous song (or restart if >3s) |
| `→` | Next song |
| `M` | Mute / Unmute |
| `S` | Toggle Shuffle |

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## 🎵 Adding Real Songs

1. Place your `.mp3` files in `src/assets/songs/`
2. Open `src/assets/songs/songData.js`
3. Update the `src` field for each song:

```js
// Before (demo mode):
src: null,

// After (with real file):
src: require('../assets/songs/your-song.mp3'),
```

4. Update `title`, `artist`, `album`, `genre`, `duration`, `color`, and `emoji` to match your songs.

## 📁 Project Structure

```
src/
├── assets/
│   └── songs/
│       └── songData.js       # Song metadata & library
├── components/
│   ├── Navbar.jsx / .css     # Top navigation bar
│   ├── Sidebar.jsx / .css    # Playlist sidebar with search
│   ├── Player.jsx / .css     # Bottom music player bar
│   ├── Controls.jsx / .css   # Play/Pause/Next/Prev/Shuffle/Repeat
│   ├── ProgressBar.jsx / .css# Seekable progress bar
│   ├── SongCard.jsx / .css   # Individual song list item
│   └── Footer.jsx / .css     # Footer with keyboard hints
├── context/
│   └── MusicContext.jsx      # Global state (React Context API)
├── pages/
│   ├── Home.jsx              # Main page
│   └── Home.css
├── App.jsx                   # Root component
├── App.css                   # Global layout & animated background
├── index.js                  # Entry point
└── index.css                 # CSS variables, fonts, reset
```

## 🎨 Design

- **Font**: Syne (display) + DM Sans (body)
- **Primary color**: #1DB954 (Spotify green)
- **Style**: Glassmorphism + ambient glow orbs
- **Animations**: CSS keyframes + smooth transitions
- **Theme**: Dark (default) / Light toggle

## 📦 Dependencies

- `react` ^18.2.0
- `react-dom` ^18.2.0
- `react-hot-toast` ^2.4.1 — toast notifications

> Note: `framer-motion` is listed as a dependency but animations are handled via pure CSS for maximum compatibility and performance. You can import and use framer-motion for additional animations if desired.

## 📝 Notes

- In demo mode (no real audio files), the player **simulates playback** by advancing the timer — all UI controls work fully.
- Favorites and recently played persist across sessions via `localStorage`.
- The player is fully keyboard-accessible and screen-reader friendly.
