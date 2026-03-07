import React from 'react';

import { useState, useEffect } from "react";

import '../App.css';

import {Icons} from '../Data/Icons.js';
import {LEVELS_DATA} from '../Data/LevelsData.js';

function FeedbackReport ({ theme, scoreResult, level, onContinue, onRetry }) {

      const getScoreColor = (score) => {
        if (score >= 80) return theme.success;
        if (score >= 60) return theme.warning;
        return theme.danger;
      };

      const getGrade = (score) => {
        if (score >= 90) return 'A';
        if (score >= 80) return 'B';
        if (score >= 70) return 'C';
        if (score >= 60) return 'D';
        return 'F';
      };

      return (
        <div className="fixed inset-0 flex items-center justify-center p-4 z-50" style={{ background: 'rgba(0,0,0,0.8)' }}>
          <div className="max-w-2xl w-full max-h-[90%] overflow-auto rounded-2xl animate-fade-in scrollbar-thin" style={{ background: theme.surface }}>
            <div className="p-6 text-center" style={{ borderBottom: `1px solid ${theme.border}` }}>
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-4" style={{ background: `${getScoreColor(scoreResult.totalScore)}20` }}>
                <span className="text-4xl font-bold font-mono" style={{ color: getScoreColor(scoreResult.totalScore) }}>
                  {getGrade(scoreResult.totalScore)}
                </span>
              </div>
              <h2 className="text-2xl font-bold font-mono" style={{ color: theme.text }}>
                Score: {scoreResult.totalScore}/{level.maxScore}
              </h2>
              <p className="text-lg mt-1" style={{ color: theme.textMuted }}>
                {scoreResult.totalScore >= 80 ? '🎉 Great work!' : scoreResult.totalScore >= 60 ? '📈 Room for improvement' : '📚 Keep practicing!'}
              </p>
            </div>

            {/* Score Breakdown */}
            <div className="p-6" style={{ borderBottom: `1px solid ${theme.border}` }}>
              <h3 className="font-semibold mb-4" style={{ color: theme.text }}>Score Breakdown</h3>
              <div className="w-fitspace-y-3">
                {[
                  { name: 'Takeoff Accuracy', score: scoreResult.breakdown.takeoff, max: 40, tooltip: 'How accurately you measured quantities from the scope drawing. Correct units and values within tolerance earn full points.' },
                  { name: 'Materials Completeness', score: scoreResult.breakdown.materials, max: 35, tooltip: 'Whether you identified all required materials with correct quantities. Includes waste factors and packaging rounding.' },
                  { name: 'Cost Realism', score: scoreResult.breakdown.cost, max: 20, tooltip: 'How close your total estimate is to expected costs. Compares your material and labor totals to industry standards.' },
                  { name: 'Data Quality', score: scoreResult.breakdown.quality, max: 5, tooltip: 'Basic validation that quantities are non-negative, waste factors are reasonable (0-30%), and no data is corrupted.' }
                ].map(item => (
                  <div key={item.name} className="xw-fit group relative">
                    <div className="xw-fit flex justify-between text-sm mb-1 cursor-help items-center">
                      <div className="xw-fit mt-2 flex items-center gap-1">
                        <span className="inline-flex mx-0 w-fit" style={{ color: theme.text }}>{item.name}</span>
                        <div className="w-fit mx-1 relative inline-block">
                          <div className="w-4 h-4 rounded-full flex items-center justify-center text-xs" style={{ background: theme.bg, border: `1px solid ${theme.border}`, color: theme.textMuted }}>
                            ?
                          </div>
                          {/* Tooltip */}
                          <div className="xw-fit absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 hidden group-hover:block z-10 w-56 p-3 rounded-lg text-xs" style={{ background: theme.bg, border: `1px solid ${theme.border}`, color: theme.textMuted, whiteSpace: 'normal' }}>
                            {item.tooltip}
                            <div className="w-fit absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0" style={{ borderLeft: '5px solid transparent', borderRight: '5px solid transparent', borderTop: `5px solid ${theme.border}` }}></div>
                          </div>
                        </div>
                      </div>
                      <span className="xbg-white flex items-center justify-end" style={{ color: theme.textMuted }}>{item.score}/{item.max}</span>
                    </div>
                    <div className="h-2 rounded-full overflow-hidden" style={{ background: theme.bg }}>
                      <div 
                        className="h-full rounded-full transition-all" 
                        style={{ 
                          width: `${(item.score / item.max) * 100}%`,
                          background: (item.score / item.max) >= 0.8 ? theme.success : (item.score / item.max) >= 0.6 ? theme.warning : theme.danger
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Variance Analysis */}
            <div className="p-6" style={{ borderBottom: `1px solid ${theme.border}` }}>
              <h3 className="font-semibold mb-4" style={{ color: theme.text }}>Variance Analysis</h3>
              <div className="overflow-x-auto">
                <table className="w-full table-fixed text-sm">
                  <thead className="w-fit">
                    <tr className="w-fit" style={{ color: theme.textMuted }}>
                      <th className="xbg-red-400 text-left py-2">Item</th>
                      <th className="text-right py-2">Your Qty</th>
                      <th className="text-right py-2">Expected</th>
                      <th className="text-right py-2">Variance</th>
                      <th className="text-left py-2 pl-4">Issue</th>
                    </tr>
                  </thead>
                  <tbody>
                    {scoreResult.variances.map((v, i) => (
                      <tr key={i} style={{ borderTop: `1px solid ${theme.border}` }}>
                        <td className="xxbg-red-400 w-fit py-2" style={{ color: theme.text }}>{v.item}</td>
                        <td className="text-right py-2 font-mono" style={{ color: theme.text }}>{v.actual}</td>
                        <td className="text-right py-2 font-mono" style={{ color: theme.textMuted }}>{v.expected}</td>
                        <td className="text-right py-2 font-mono" style={{ 
                          color: v.variance <= 10 ? theme.success : v.variance <= 25 ? theme.warning : theme.danger 
                        }}>
                          {v.variance.toFixed(1)}%
                        </td>
                        <td className="py-2 pl-4">
                          <span className="text-xs px-2 py-1 rounded-full" style={{ 
                            background: theme.bg, 
                            color: v.tag === 'correct' ? theme.success : theme.warning 
                          }}>
                            {v.tag}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Improvement Tips */}
            {scoreResult.tips.length > 0 && (
              <div className="p-6" style={{ borderBottom: `1px solid ${theme.border}` }}>
                <h3 className="font-semibold mb-4" style={{ color: theme.text }}>Improvement Tips</h3>
                <ul className="space-y-2">
                  {scoreResult.tips.map((tip, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <Icons.Info />
                      <span style={{ color: theme.textMuted }}>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Actions */}
            <div className="p-6 flex gap-3">
              <button
                onClick={onRetry}
                className="flex-1 py-3 rounded-lg font-semibold transition-colors"
                style={{ background: theme.bg, border: `1px solid ${theme.border}`, color: theme.text }}
              >
                Try Again
              </button>
              {scoreResult.totalScore >= 60 && (
                <button
                  onClick={onContinue}
                  className="flex-1 py-3 rounded-lg font-semibold transition-colors"
                  style={{ background: theme.primary, color: '#fff' }}
                >
                  {level.id < LEVELS_DATA.length ? 'Next Level' : 'Finish'}
                </button>
              )}
            </div>
          </div>
        </div>
        );
}

export default FeedbackReport ;