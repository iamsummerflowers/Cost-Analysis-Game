import React from 'react';
import '../App.css';

import {Icons} from '../Data/Icons';


function About({ theme }) {

        return (
      <section id="about" className="py-20 px-4" style={{ background: theme.surface }}>
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center font-mono" style={{ color: theme.text }}>
            Learning Objectives
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Scope Interpretation', desc: 'Read plans and specifications to identify measurable quantities' },
              { title: 'Unit Consistency', desc: 'Convert between units (SF, SY, CY, LF) without errors' },
              { title: 'Assembly Logic', desc: 'Map assemblies to their component materials (BOM)' },
              { title: 'Waste Factors', desc: 'Apply appropriate waste percentages for different materials' },
              { title: 'Packaging Rules', desc: 'Round quantities to purchasable package sizes' },
              { title: 'Assumption Handling', desc: 'Document and justify assumptions for ambiguous scope' }
            ].map((item, i) => (
              <div key={i} className="flex gap-4 p-4 rounded-lg animate-slide-in" style={{ background: theme.bg, animationDelay: `${i * 0.05}s` }}>
                <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center" style={{ background: theme.secondary, color: '#fff' }}>
                  <Icons.Check />
                </div>
                <div>
                  <h4 className="font-semibold mb-1" style={{ color: theme.text }}>{item.title}</h4>
                  <p className="text-sm" style={{ color: theme.textMuted }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
        );
}

export default About;