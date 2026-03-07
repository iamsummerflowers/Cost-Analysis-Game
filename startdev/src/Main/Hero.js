import React from 'react';
import '../App.css';

import {THEMES} from '../Data/Themes';
import {Icons} from '../Data/Icons';

// import Button from '../UIE/Button.js';


function Hero({ theme, config, onStartGame }) {
      
      return (
      <section className="relative overflow-hidden py-20 px-4">
        <div className="absolute inset-0 grid-blueprint opacity-50" />
        <div className="max-w-[1200px] mx-auto relative z-10">
          <div className="text-center animate-fade-in">
            <div className="w-fit inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6" style={{ background: theme.surface, border: `1px solid ${theme.border}` }}>
              <Icons.Calculator />
              <span className="text-sm font-medium" style={{ color: theme.textMuted }}>Cost Engineering Training Platform</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 font-mono" style={{ color: theme.text }}>
              {config.game_title || 'Cost Engineering Academy'}
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto" style={{ color: theme.textMuted }}>
              {config.tagline || 'Master the art of quantity takeoff and material estimation through interactive challenges'}
            </p>
            <div className="w-fit flex flex-col sm:flex-row gap-4 justify-center mx-auto">
              <button
                onClick={onStartGame}
                className="w-fit inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg font-semibold text-lg transition-all hover:scale-105"
                style={{ background: theme.primary, color: '#fff' }}
              >
                <Icons.Play />
                Start Training
              </button>
              <a
                href="#about"
                className="w-fit inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg font-semibold text-lg transition-all"
                style={{ background: theme.surface, color: theme.text, border: `1px solid ${theme.border}` }}
              >
                <Icons.Book />
                Learn More
              </a>
            </div>
          </div>
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: <Icons.Calculator />, title: 'Quantity Takeoff', desc: 'Convert scope documents into accurate measurements' },
              { icon: <Icons.Cube />, title: 'Material Estimation', desc: 'Build complete bills of materials with waste factors' },
              { icon: <Icons.Trophy />, title: 'Scoring & Feedback', desc: 'Track accuracy and improve your estimating skills' }
            ].map((item, i) => (
              <div
                key={i}
                className="p-6 rounded-xl animate-fade-in"
                style={{ background: theme.surface, border: `1px solid ${theme.border}`, animationDelay: `${i * 0.1}s` }}
              >
                <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4" style={{ background: `${theme.primary}20`, color: theme.primary }}>
                  {item.icon}
                </div>
                <h3 className="text-lg font-semibold mb-2" style={{ color: theme.text }}>{item.title}</h3>
                <p style={{ color: theme.textMuted }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
  );
}

export default Hero;