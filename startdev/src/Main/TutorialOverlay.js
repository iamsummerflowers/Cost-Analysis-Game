import React from 'react';

import { useState, useEffect } from "react";

import '../App.css';

import {THEMES} from '../Data/Themes.js';
import {Icons} from '../Data/Icons.js';


function TutorialOverlay({ theme, onDismiss }) {
      const [step, setStep] = useState(0);
      const steps = [
        { title: 'Welcome!', content: 'This game teaches cost engineering through quantity takeoff and material estimation challenges.' },
        { title: 'Read the Scope', content: 'Start by reviewing the scope drawing and specifications. Identify all measurable quantities.' },
        { title: 'Enter Takeoffs', content: 'Input your quantity measurements with correct units in the Takeoff Panel.' },
        { title: 'Build Materials', content: 'Use assemblies or add individual materials, applying waste factors and packaging rules.' },
        { title: 'Submit & Learn', content: 'Submit your estimate to receive detailed feedback on accuracy and areas for improvement.' }
      ];

      return (
        <div className="fixed inset-0 flex items-center justify-center p-4 z-50" style={{ background: 'rgba(0,0,0,0.8)' }}>
          <div className="max-w-md w-full rounded-2xl p-6 animate-fade-in" style={{ background: theme.surface }}>
            <div className="flex items-center justify-between mb-6">
              <div className="flex gap-1">
                {steps.map((_, i) => (
                  <div 
                    key={i} 
                    className="w-2 h-2 rounded-full transition-colors"
                    style={{ background: i === step ? theme.primary : theme.border }}
                  />
                ))}
              </div>
              <button onClick={onDismiss} style={{ color: theme.textMuted }}>
                <Icons.X />
              </button>
            </div>
            <div className="text-center mb-6">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: `${theme.primary}20` }}>
                <Icons.Book />
              </div>
              <h3 className="text-xl font-bold mb-2" style={{ color: theme.text }}>{steps[step].title}</h3>
              <p style={{ color: theme.textMuted }}>{steps[step].content}</p>
            </div>
            <div className="flex gap-3">
              {step > 0 && (
                <button
                  onClick={() => setStep(step - 1)}
                  className="flex-1 py-2 rounded-lg transition-colors"
                  style={{ background: theme.bg, color: theme.text }}
                >
                  Back
                </button>
              )}
              {step < steps.length - 1 ? (
                <button
                  onClick={() => setStep(step + 1)}
                  className="flex-1 py-2 rounded-lg transition-colors"
                  style={{ background: theme.primary, color: '#fff' }}
                >
                  Next
                </button>
              ) : (
                <button
                  onClick={onDismiss}
                  className="flex-1 py-2 rounded-lg transition-colors"
                  style={{ background: theme.primary, color: '#fff' }}
                >
                  Start Learning
                </button>
              )}
            </div>
          </div>
        </div>
        );
}

export default TutorialOverlay;