// src/assets/songs/songData.js

import song1 from "./song1.mpeg";
import song2 from "./song2.mpeg";
import song3 from "./song3.mpeg";
import song4 from "./song4.mpeg";
import song5 from "./song5.mpeg";
import song6 from "./song6.mpeg";
import song7 from "./song7.mpeg";
import song8 from "./song8.mpeg";
import song9 from "./song9.mpeg";
import song10 from "./song10.mpeg";

export const SONGS = [
  {
    id: 1,
    title: "Neon Pulse",
    artist: "Synthwave Collective",
    album: "Electric Dreams",
    genre: "Synthwave",
    duration: 117,
    src: song1,
    color: ["#1DB954", "#0d6e33"],
    emoji: "🎵"
  },
  {
    id: 2,
    title: "Midnight Drive",
    artist: "Luna Echo",
    album: "City Lights",
    genre: "Lo-Fi",
    duration: 283,
    src: song2,
    color: ["#8B5CF6", "#4C1D95"],
    emoji: "🌙"
  },
  {
    id: 3,
    title: "Golden Hour",
    artist: "The Cascades",
    album: "Summertime Haze",
    genre: "Indie Pop",
    duration: 201,
    src: song3,
    color: ["#F59E0B", "#92400E"],
    emoji: "🌅"
  },
  {
    id: 4,
    title: "Deep Blue",
    artist: "Oceanic",
    album: "Underwater",
    genre: "Ambient",
    duration: 271,
    src: song4,
    color: ["#0EA5E9", "#0C4A6E"],
    emoji: "🌊"
  },
  {
    id: 5,
    title: "Voltage",
    artist: "Electric Storm",
    album: "Power Grid",
    genre: "Electronic",
    duration: 272,
    src: song5,
    color: ["#EF4444", "#7F1D1D"],
    emoji: "⚡"
  },
  {
    id: 6,
    title: "Sakura Drift",
    artist: "Tokyo Garden",
    album: "Eastern Winds",
    genre: "J-Pop",
    duration: 299,
    src: song6,
    color: ["#EC4899", "#831843"],
    emoji: "🌸"
  },
  {
    id: 7,
    title: "Concrete Jungle",
    artist: "Urban Poet",
    album: "Street Stories",
    genre: "Hip-Hop",
    duration: 208,
    src: song7,
    color: ["#6B7280", "#111827"],
    emoji: "🏙️"
  },
  {
    id: 8,
    title: "Firefly",
    artist: "Meadow Sound",
    album: "Summer Nights",
    genre: "Folk",
    duration: 218,
    src: song8,
    color: ["#84CC16", "#1A2E05"],
    emoji: "✨"
  },
  {
    id: 9,
    title: "Lost in Space",
    artist: "Cosmonaut",
    album: "Orbital",
    genre: "Space Ambient",
    duration: 197,
    src: song9,
    color: ["#06B6D4", "#083344"],
    emoji: "🚀"
  },
  {
    id: 10,
    title: "Rhythm & Soul",
    artist: "Groove Machine",
    album: "Funk Factory",
    genre: "Funk",
    duration: 80,
    src: song10,
    color: ["#F97316", "#7C2D12"],
    emoji: "🎸"
  }
];

export const formatTime = (seconds) => {
  if (!seconds || isNaN(seconds)) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
};