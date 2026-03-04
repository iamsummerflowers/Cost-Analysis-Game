import React from 'react';
import '../App.css';

import {THEMES} from '../Data/Themes.js';
import {Icons} from '../Data/Icons.js';


function Events({ theme }) {

      
      return (
      <section className="py-20 px-4">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center font-mono" style={{ color: theme.text }}>
            Learning Resources
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { type: 'Guide', title: 'Quantity Takeoff Basics', desc: 'Master the fundamentals of measuring from plans' },
              { type: 'Video', title: 'Assembly Mapping 101', desc: 'Learn to break down assemblies into components' },
              { type: 'Practice', title: 'Waste Factor Workshop', desc: 'Interactive exercises on material waste' }
            ].map((e, i) => (
              <div key={i} className="p-6 rounded-xl" style={{ background: theme.surface, border: `1px solid ${theme.border}` }}>
                <span className="text-xs font-semibold px-3 py-1 rounded-full" style={{ background: theme.primary, color: '#fff' }}>
                  {e.type}
                </span>
                <h3 className="text-lg font-semibold mt-4 mb-2" style={{ color: theme.text }}>{e.title}</h3>
                <p className="text-sm" style={{ color: theme.textMuted }}>{e.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
  );
}

export default Events;