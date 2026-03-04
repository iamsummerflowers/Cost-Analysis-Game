import React from 'react';
import '../App.css';

import {THEMES} from '../Data/Themes.js';
import {Icons} from '../Data/Icons.js';

function Media({ theme }) {

      return (
      <section className="py-20 px-4" style={{ background: theme.surface }}>
        <div className="max-w-[1200px] mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4 font-mono" style={{ color: theme.text }}>
            Ready to Master Cost Engineering?
          </h2>
          <p className="text-lg mb-8" style={{ color: theme.textMuted }}>
            Start your journey with Level 1: Foundation Basics
          </p>
          <div className="flex justify-center gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold font-mono" style={{ color: theme.primary }}>6</div>
              <div className="text-sm" style={{ color: theme.textMuted }}>Levels</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold font-mono" style={{ color: theme.secondary }}>50+</div>
              <div className="text-sm" style={{ color: theme.textMuted }}>Materials</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold font-mono" style={{ color: theme.warning }}>∞</div>
              <div className="text-sm" style={{ color: theme.textMuted }}>Practice</div>
            </div>
          </div>
        </div>
      </section>
  );
}

export default Media;