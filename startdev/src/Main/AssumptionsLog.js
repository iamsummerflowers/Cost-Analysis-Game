import React from 'react';

import { useState, useEffect } from "react";

import '../App.css';

import {Icons} from '../Data/Icons.js';



function AssumptionsLog ({ theme, assumptions, onUpdateAssumptions, requiresAssumptions }) {
      const [newAssumption, setNewAssumption] = useState('');

      const addAssumption = () => {
        if (newAssumption.trim()) {
          onUpdateAssumptions([...assumptions, { id: Date.now(), text: newAssumption.trim() }]);
          setNewAssumption('');
        }
      };

      const removeAssumption = (id) => {
        onUpdateAssumptions(assumptions.filter(a => a.id !== id));
      };

      return (
        <div className="rounded-xl overflow-hidden" style={{ background: theme.surface, border: `1px solid ${theme.border}` }}>
          <div className="p-4 flex items-center justify-between" style={{ borderBottom: `1px solid ${theme.border}` }}>
            <div>
              <h3 className="font-semibold font-mono" style={{ color: theme.text }}>Assumptions Log</h3>
              {/* {requiresAssumptions && (
                <p className="text-xs mt-1" style={{ color: theme.warning }}>⚠️ This level requires documented assumptions</p>
              )} */}
            </div>
          </div>
          <div className="p-4 space-y-3">
            <div className="flex gap-2">
              <input
                type="text"
                value={newAssumption}
                onChange={(e) => setNewAssumption(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addAssumption()}
                placeholder="Document an assumption..."
                className="flex-1 px-3 py-2 rounded-lg text-sm"
                style={{ background: theme.bg, border: `1px solid ${theme.border}`, color: theme.text }}
              />
              <button
                onClick={addAssumption}
                className="w-fit px-4 py-2 rounded-lg transition-colors"
                style={{ background: theme.primary, color: '#fff' }}
              >
                Add
              </button>
            </div>
            {assumptions.length === 0 ? (
              <p className="text-sm text-center py-2" style={{ color: theme.textMuted }}>
                No assumptions recorded
              </p>
            ) : (
              <ul className="space-y-2">
                {assumptions.map(a => (
                  <li key={a.id} className="flex items-start justify-between p-2 rounded" style={{ background: theme.bg }}>
                    <span className="text-sm" style={{ color: theme.text }}>{a.text}</span>
                    <button className="w-fit" onClick={() => removeAssumption(a.id)} style={{ color: theme.danger }}>
                      <Icons.X />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
        );
}

export default AssumptionsLog ;