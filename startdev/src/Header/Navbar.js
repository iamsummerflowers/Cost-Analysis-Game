import React from 'react';
import '../App.css';
// import { Link } from 'react-router-dom';
import {defaultConfig} from '../Data/defaultConfig';

import Button from '../UIE/Button.js';


function Navbar({ config = defaultConfig, currentRoute, setCurrentRoute }) {
      const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
      const [scrolled, setScrolled] = React.useState(false);
      
      React.useEffect(() => {
        const handleScroll = () => {
          setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
      }, []);
      
      const handleNavClick = (item) => {
        if (item === 'Events' || item === 'Media') {
          setCurrentRoute(item.toLowerCase());
        } else {
          if (currentRoute !== 'home') {
            setCurrentRoute('home');
            setTimeout(() => {
              const element = document.getElementById(item.toLowerCase());
              if (element) element.scrollIntoView({ behavior: 'smooth' });
            }, 100);
          } else {
            const element = document.getElementById(item.toLowerCase());
            if (element) element.scrollIntoView({ behavior: 'smooth' });
          }
        }
        setMobileMenuOpen(false);
      };
      
      return (
        <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${scrolled ? 'bg-main/95 backdrop-blur-md border-b border-main' : ''}`}>
          <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-20">
              <button 
                onClick={() => setCurrentRoute('home')}
                className="w-fit font-display text-2xl font-bold text-primary hover:text-primary-2 transition-colors"
              >
                {config.brand_name}
              </button>
              
              <div className="w-fit hidden md:flex items-center gap-8">
                {config.navigation.map((item) => (
                  <button
                    key={item}
                    onClick={() => handleNavClick(item)}
                    className="w-fit text-muted hover:text-primary transition-colors font-medium"
                  >
                    {item}
                  </button>
                ))}
                <Button size="sm" onClick={() => handleNavClick('Contact')}>
                  {config.primary_cta_text}
                </Button>
              </div>
              
              <button
                className="w-fit md:hidden text-muted hover:text-main p-2"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle menu"
                aria-expanded={mobileMenuOpen}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {mobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
            
            {mobileMenuOpen && (
              <div className="md:hidden bg-surface border border-main rounded-2xl mt-2 p-4 animate-fade-in-up">
                {config.navigation.map((item) => (
                  <button
                    key={item}
                    onClick={() => handleNavClick(item)}
                    className="w-fit block w-full text-left py-3 px-4 text-muted hover:text-primary hover:bg-main/50 rounded-lg transition-colors"
                  >
                    {item}
                  </button>
                ))}
                <Button className="w-fit mt-4" onClick={() => handleNavClick('Contact')}>
                  {config.primary_cta_text}
                </Button>
              </div>
            )}
          </nav>
        </header>
  );
}

export default Navbar;