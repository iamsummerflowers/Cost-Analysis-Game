import React from 'react';
import './App.css';

import { useState, useEffect } from "react";
import { Link } from 'react-router-dom';

import {THEMES} from './Data/Themes.js';
import {LEVELS_DATA} from './Data/LevelsData.js';
import {Icons} from './Data/Icons.js';
import {HelperFunctions} from './Data/Icons.js';

import Navbar from './Header/Navbar.js';

import Hero from './Main/Hero.js';
import TutorialOverlay from './Main/TutorialOverlay.js';
import LevelSelect from './Main/LevelSelect.js';
import GameShell from './Main/GameShell.js';

import About from './Main/About.js';
import Testimonials from './Main/Testimonials.js';
import Events from './Main/Events.js';
import Media from './Main/Media.js';
// import Contact from './Main/Contact.js';
import ThemeSwitcher from './Main/ThemeSwitcher.js';


import Footer from './Footer/Footer.js';


function App() {
      const [config, setConfig] = useState({
        game_title: 'Cost Engineering Academy',
        tagline: 'Master the art of quantity takeoff and material estimation through interactive challenges'
      });
      const [themeName, setThemeName] = useState('blueprint');
      const [view, setView] = useState('home');
      const [selectedLevel, setSelectedLevel] = useState(null);
      const [completedLevels, setCompletedLevels] = useState([]);
      const [showTutorial, setShowTutorial] = useState(false);

      const theme = THEMES[themeName];


      const saveProgress = (data) => {
        try {
          localStorage.setItem('costEngAcademy_progress', JSON.stringify(data));
        } catch (e) {
          console.error('Failed to save progress:', e);
        }
      };

      const loadProgress = () => {
        try {
          const saved = localStorage.getItem('costEngAcademy_progress');
          return saved ? JSON.parse(saved) : null;
        } catch (e) {
          console.error('Failed to load progress:', e);
          return null;
        }
      };

      // Load completed levels from storage
      useEffect(() => {
        const saved = loadProgress();
        if (saved?.completedLevels) {
          setCompletedLevels(saved.completedLevels);
        }
        if (!saved?.tutorialSeen) {
          setShowTutorial(true);
        }
      }, []);

      const handleStartGame = () => {
        setView('levels');
      };

      const handleSelectLevel = (levelId) => {
        const level = LEVELS_DATA.find(l => l.id === levelId);
        setSelectedLevel(level);
        setView('game');
      };

      const handleLevelComplete = (levelId) => {
        const newCompleted = [...new Set([...completedLevels, levelId])];
        setCompletedLevels(newCompleted);
        saveProgress({ ...loadProgress(), completedLevels: newCompleted });
        
        // Auto-advance to next level or back to selection
        if (levelId < LEVELS_DATA.length) {
          const nextLevel = LEVELS_DATA.find(l => l.id === levelId + 1);
          setSelectedLevel(nextLevel);
        } else {
          setView('levels');
        }
      };

      const dismissTutorial = () => {
        setShowTutorial(false);
        saveProgress({ ...loadProgress(), tutorialSeen: true });
      };

      const cycleTheme = () => {
        const themes = Object.keys(THEMES);
        const currentIndex = themes.indexOf(themeName);
        const nextIndex = (currentIndex + 1) % themes.length;
        setThemeName(themes[nextIndex]);
      };

      return (
        <div className="min-h-full font-sans" style={{ background: theme.bg, color: theme.text }}>
          {/* Theme Toggle */}
          <div className="fixed top-4 right-4 z-40">
            <button
              onClick={cycleTheme}
              className="p-3 rounded-full shadow-lg transition-all hover:scale-110"
              style={{ background: theme.surface, border: `1px solid ${theme.border}`, color: theme.text }}
              title={`Theme: ${theme.name}`}
            >
              {themeName === 'light' ? <Icons.Sun /> : <Icons.Moon />}
            </button>
          </div>

          {/* Tutorial Overlay */}
          {showTutorial && <TutorialOverlay theme={theme} onDismiss={dismissTutorial} />}

          {/* Views */}
          {view === 'home' && (
            <>
              <Hero theme={theme} config={config} onStartGame={handleStartGame} />
              <About theme={theme} />
              <Testimonials theme={theme} />
              <Events theme={theme} />
              <Media theme={theme} />
              <Footer theme={theme} />
            </>
          )}

          {view === 'levels' && (
            <LevelSelect 
              theme={theme} 
              completedLevels={completedLevels}
              onSelectLevel={handleSelectLevel}
              onBack={() => setView('home')}
            />
          )}

          {view === 'game' && selectedLevel && (
            <GameShell 
              theme={theme}
              level={selectedLevel}
              completedLevels={completedLevels}
              onBack={() => setView('levels')}
              onComplete={handleLevelComplete}
            />
          )}
        </div>
  );
}

export default App;
