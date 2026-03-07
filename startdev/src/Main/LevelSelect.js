import React from 'react';
import '../App.css';

import {Icons} from '../Data/Icons';
import {LEVELS_DATA} from '../Data/LevelsData';


function LevelSelect({ theme, completedLevels, onSelectLevel, onBack }) {

        return (
      <div className="py-12 px-4">
        <div className="max-w-[1200px] mx-auto">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-lg transition-colors"
            style={{ color: theme.textMuted }}
          >
            <Icons.ArrowLeft />
            Back to Home
          </button>
          <h2 className="text-3xl font-bold mb-8 font-mono" style={{ color: theme.text }}>Select a Level</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {LEVELS_DATA.map((level, i) => {
              const isCompleted = completedLevels.includes(level.id);
              return (
                <button
                  key={level.id}
                  onClick={() => onSelectLevel(level.id)}
                  className={`p-6 rounded-xl text-left transition-all hover:scale-102 cursor-pointer animate-fade-in`}
                  style={{ 
                    background: theme.surface, 
                    border: `2px solid ${isCompleted ? theme.success : theme.border}`,
                    animationDelay: `${i * 0.05}s`
                  }}
                >
                  <div className="flex items-start justify-between mb-4">
                    <span className="w-fit text-sm font-mono px-2 py-1 rounded" style={{ background: theme.bg, color: theme.textMuted }}>
                      Level {level.id}
                    </span>
                    {isCompleted && (
                      <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{ background: theme.success, color: '#fff' }}>
                        <Icons.Check />
                      </div>
                    )}
                  </div>
                  <h3 className="text-xl font-semibold mb-2" style={{ color: theme.text }}>{level.name}</h3>
                  <p className="text-sm mb-4" style={{ color: theme.textMuted }}>{level.description}</p>
                  <div className="w-fit flex items-center gap-2">
                    <span className="text-xs px-2 py-1 rounded-full" style={{ 
                      background: level.difficulty === 'Beginner' ? `${theme.success}20` : level.difficulty === 'Intermediate' ? `${theme.warning}20` : `${theme.danger}20`,
                      color: level.difficulty === 'Beginner' ? theme.success : level.difficulty === 'Intermediate' ? theme.warning : theme.danger
                    }}>
                      {level.difficulty}
                    </span>
                    <span className="text-xs" style={{ color: theme.textMuted }}>
                      {level.maxScore} pts
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
        );
}

export default LevelSelect;