import React from 'react';
import { Toaster } from 'react-hot-toast';
import { MusicProvider } from './context/MusicContext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Player from './components/Player';
import Footer from './components/Footer';
import Home from './pages/Home';
import './App.css';

function App() {
  return (
    <MusicProvider>
      <div className="app">
        {/* Background ambient orbs */}
        <div className="app__bg">
          <div className="app__orb app__orb--1" />
          <div className="app__orb app__orb--2" />
          <div className="app__orb app__orb--3" />
        </div>

        <Navbar />
        <Sidebar />

        <div className="app__content">
          <Home />
          <Footer />
        </div>

        <Player />

        <Toaster
          position="top-right"
          toastOptions={{ duration: 2500 }}
        />
      </div>
    </MusicProvider>
  );
}

export default App;
