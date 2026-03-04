import React from 'react';
import '../App.css';

import {defaultConfig} from '../Data/defaultConfig';


function ThemeSwitcher () {
      const [isWarm, setIsWarm] = React.useState(false);
      
      const toggleTheme = () => {
        const html = document.documentElement;
        if (isWarm) {
          html.classList.remove('theme-warm');
        } else {
          html.classList.add('theme-warm');
        }
        setIsWarm(!isWarm);
      };
      
      return (
        <button
          onClick={toggleTheme}
          className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full bg-surface border border-main flex items-center justify-center text-muted hover:text-primary hover:border-primary transition-all shadow-lg"
          aria-label="Toggle theme"
          title={isWarm ? "Switch to Blue theme" : "Switch to Warm theme"}
        >
          {isWarm ? '🔵' : '🟠'}
        </button>
  );
}

export default ThemeSwitcher;