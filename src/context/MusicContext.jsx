import React, { createContext, useContext, useState, useRef, useEffect, useCallback } from 'react';
import { SONGS } from '../assets/songs/songData';
import toast from 'react-hot-toast';

const MusicContext = createContext(null);

export const MusicProvider = ({ children }) => {
  const audioRef = useRef(null);

  // Core state
  const [songs] = useState(SONGS);
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);
  const [isShuffled, setIsShuffled] = useState(false);
  const [repeatMode, setRepeatMode] = useState('none'); // 'none' | 'all' | 'one'

  // UI state
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Persistent state
  const [favorites, setFavorites] = useState(() => {
    try { return JSON.parse(localStorage.getItem('beatflow_favorites')) || []; }
    catch { return []; }
  });
  const [recentlyPlayed, setRecentlyPlayed] = useState(() => {
    try { return JSON.parse(localStorage.getItem('beatflow_recent')) || []; }
    catch { return []; }
  });

  const currentSong = songs[currentSongIndex];

  // Sync theme
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  // Persist favorites
  useEffect(() => {
    localStorage.setItem('beatflow_favorites', JSON.stringify(favorites));
  }, [favorites]);

  // Persist recent
  useEffect(() => {
    localStorage.setItem('beatflow_recent', JSON.stringify(recentlyPlayed));
  }, [recentlyPlayed]);

  // Audio event listeners
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTimeUpdate = () => setCurrentTime(audio.currentTime);
    const onLoadedMetadata = () => {
      setDuration(audio.duration);
      setIsLoading(false);
    };
    const onEnded = () => handleSongEnd();
    const onWaiting = () => setIsLoading(true);
    const onCanPlay = () => setIsLoading(false);

    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('loadedmetadata', onLoadedMetadata);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('waiting', onWaiting);
    audio.addEventListener('canplay', onCanPlay);

    return () => {
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('waiting', onWaiting);
      audio.removeEventListener('canplay', onCanPlay);
    };
  }, [currentSongIndex]);

  // Volume sync
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  // Play/pause sync
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      // If no src, simulate playback
      if (!currentSong.src) {
        simulatePlayback();
        return;
      }
      audio.play().catch(() => setIsPlaying(false));
    } else {
      audio.pause();
      stopSimulation();
    }
  }, [isPlaying, currentSongIndex]);

  // Simulation for demo (no real audio files)
  const simulationRef = useRef(null);
  const simulatePlayback = useCallback(() => {
    stopSimulation();
    setDuration(currentSong.duration);
    simulationRef.current = setInterval(() => {
      setCurrentTime(prev => {
        if (prev >= currentSong.duration) {
          handleSongEnd();
          return 0;
        }
        return prev + 1;
      });
    }, 1000);
  }, [currentSong]);

  const stopSimulation = () => {
    if (simulationRef.current) {
      clearInterval(simulationRef.current);
      simulationRef.current = null;
    }
  };

  const handleSongEnd = useCallback(() => {
    if (repeatMode === 'one') {
      setCurrentTime(0);
      if (currentSong.src) {
        audioRef.current.currentTime = 0;
        audioRef.current.play();
      } else {
        simulatePlayback();
      }
    } else if (repeatMode === 'all' || true) {
      playNext();
    }
  }, [repeatMode, currentSong]);

  const addToRecent = useCallback((song) => {
    setRecentlyPlayed(prev => {
      const filtered = prev.filter(id => id !== song.id);
      return [song.id, ...filtered].slice(0, 10);
    });
  }, []);

  const playSong = useCallback((index) => {
    stopSimulation();
    setCurrentTime(0);
    setCurrentSongIndex(index);
    setIsPlaying(true);
    addToRecent(songs[index]);

    toast(`Now Playing: ${songs[index].title}`, {
      icon: songs[index].emoji,
      style: {
        background: 'rgba(15,20,28,0.95)',
        color: '#f0f4f8',
        border: '1px solid rgba(29,185,84,0.3)',
        borderRadius: '12px',
        fontFamily: 'DM Sans, sans-serif',
        fontSize: '14px',
      },
      duration: 2500,
    });
  }, [songs, addToRecent]);

  const togglePlay = useCallback(() => {
    setIsPlaying(prev => !prev);
  }, []);

  const playNext = useCallback(() => {
    let nextIndex;
    if (isShuffled) {
      do { nextIndex = Math.floor(Math.random() * songs.length); }
      while (nextIndex === currentSongIndex && songs.length > 1);
    } else {
      nextIndex = (currentSongIndex + 1) % songs.length;
    }
    playSong(nextIndex);
  }, [currentSongIndex, songs.length, isShuffled, playSong]);

  const playPrev = useCallback(() => {
    if (currentTime > 3) {
      setCurrentTime(0);
      if (audioRef.current) audioRef.current.currentTime = 0;
      return;
    }
    const prevIndex = (currentSongIndex - 1 + songs.length) % songs.length;
    playSong(prevIndex);
  }, [currentSongIndex, songs.length, currentTime, playSong]);

  const seekTo = useCallback((time) => {
    setCurrentTime(time);
    if (audioRef.current && currentSong.src) {
      audioRef.current.currentTime = time;
    }
  }, [currentSong]);

  const toggleFavorite = useCallback((songId) => {
    setFavorites(prev => {
      const isFav = prev.includes(songId);
      if (isFav) {
        toast('Removed from favorites', { icon: '💔', style: { background: 'rgba(15,20,28,0.95)', color: '#f0f4f8', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', fontFamily: 'DM Sans', fontSize: '14px' } });
        return prev.filter(id => id !== songId);
      } else {
        toast('Added to favorites', { icon: '💚', style: { background: 'rgba(15,20,28,0.95)', color: '#f0f4f8', border: '1px solid rgba(29,185,84,0.3)', borderRadius: '12px', fontFamily: 'DM Sans', fontSize: '14px' } });
        return [...prev, songId];
      }
    });
  }, []);

  const cycleRepeat = useCallback(() => {
    setRepeatMode(prev => {
      if (prev === 'none') return 'all';
      if (prev === 'all') return 'one';
      return 'none';
    });
  }, []);

  const filteredSongs = songs.filter(s =>
    s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.artist.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.genre.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const recentSongs = recentlyPlayed
    .map(id => songs.find(s => s.id === id))
    .filter(Boolean)
    .slice(0, 6);

  const favoriteSongs = songs.filter(s => favorites.includes(s.id));

  // Keyboard shortcuts
  useEffect(() => {
    const handleKey = (e) => {
      if (e.target.tagName === 'INPUT') return;
      if (e.code === 'Space') { e.preventDefault(); togglePlay(); }
      if (e.code === 'ArrowRight') playNext();
      if (e.code === 'ArrowLeft') playPrev();
      if (e.code === 'KeyM') setIsMuted(prev => !prev);
      if (e.code === 'KeyS') setIsShuffled(prev => !prev);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [togglePlay, playNext, playPrev]);

  return (
    <MusicContext.Provider value={{
      audioRef, songs, filteredSongs, favoriteSongs, recentSongs,
      currentSong, currentSongIndex, isPlaying, currentTime, duration,
      volume, isMuted, isShuffled, repeatMode, isDarkMode, searchQuery,
      isSidebarOpen, isLoading, favorites, recentlyPlayed,
      playSong, togglePlay, playNext, playPrev, seekTo,
      setVolume, setIsMuted, setIsShuffled, cycleRepeat,
      setIsDarkMode, setSearchQuery, setIsSidebarOpen,
      toggleFavorite,
    }}>
      {children}
      <audio ref={audioRef} src={currentSong?.src || undefined} preload="metadata" />
    </MusicContext.Provider>
  );
};

export const useMusic = () => {
  const ctx = useContext(MusicContext);
  if (!ctx) throw new Error('useMusic must be used within MusicProvider');
  return ctx;
};
