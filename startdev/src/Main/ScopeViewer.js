import React from 'react';

import { useState, useRef } from "react";

import '../App.css';

import {THEMES} from '../Data/Themes.js';
import {Icons} from '../Data/Icons.js';
import {ScopeDrawings} from '../Data/ScopeDrawings.js';


function ScopeViewer ({ theme, level, zoomLevel, onZoomChange }) {
      const DrawingComponent = ScopeDrawings[level.scopeImage] || ScopeDrawings.slab;
      const [panX, setPanX] = useState(0);
      const [panY, setPanY] = useState(0);
      const [isPanning, setIsPanning] = useState(false);
      const [panStart, setPanStart] = useState({ x: 0, y: 0 });
      const containerRef = useRef(null);

      const handleMouseDown = (e) => {
        if (e.button === 0) { // Left click
          setIsPanning(true);
          setPanStart({ x: e.clientX - panX, y: e.clientY - panY });
        }
      };

      const handleMouseMove = (e) => {
        if (isPanning) {
          setPanX(e.clientX - panStart.x);
          setPanY(e.clientY - panStart.y);
        }
      };

      const handleMouseUp = () => {
        setIsPanning(false);
      };

      const handleWheel = (e) => {
        e.preventDefault();
        const delta = e.deltaY > 0 ? -25 : 25;
        const newZoom = Math.max(50, Math.min(200, zoomLevel + delta));
        onZoomChange(newZoom);
      };

      const handleDoubleClick = () => {
        onZoomChange(100);
        setPanX(0);
        setPanY(0);
      };

      const handleReset = () => {
        onZoomChange(100);
        setPanX(0);
        setPanY(0);
      };

      return (
        <div className="rounded-xl overflow-hidden" style={{ background: theme.surface, border: `1px solid ${theme.border}` }}>
          <div className="p-4 flex items-center justify-between" style={{ borderBottom: `1px solid ${theme.border}` }}>
            <h3 className="font-semibold font-mono" style={{ color: theme.text }}>Scope Drawing</h3>
            <div className="flex items-center gap-2">
              <button
                onClick={() => onZoomChange(Math.max(50, zoomLevel - 25))}
                className="w-fit p-2 rounded-lg transition-colors"
                style={{ background: theme.bg, color: theme.textMuted }}
                title="Zoom out"
              >
                <Icons.Minus />
              </button>
              <span className="text-sm font-mono w-16 text-center" style={{ color: theme.text }}>{zoomLevel}%</span>
              <button
                onClick={() => onZoomChange(Math.min(200, zoomLevel + 25))}
                className="w-fit p-2 rounded-lg transition-colors"
                style={{ background: theme.bg, color: theme.textMuted }}
                title="Zoom in"
              >
                <Icons.Plus />
              </button>
              <button
                onClick={handleReset}
                className="w-fit p-2 rounded-lg transition-colors text-xs"
                style={{ background: theme.bg, color: theme.textMuted }}
                title="Reset zoom and pan"
              >
                <Icons.Refresh />
              </button>
            </div>
          </div>
          <div 
            ref={containerRef}
            className="p-4 overflow-auto cursor-grab active:cursor-grabbing select-none"
            style={{ 
              maxHeight: '400px',
              userSelect: 'none'
            }}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onWheel={handleWheel}
            onDoubleClick={handleDoubleClick}
          >
            <div style={{ 
              transform: `translate(${panX}px, ${panY}px) scale(${zoomLevel / 100})`, 
              transformOrigin: 'top left', 
              transition: isPanning ? 'none' : 'transform 0.2s'
            }}>
              <div style={{ color: theme.primary }}>
                <DrawingComponent />
              </div>
            </div>
          </div>
          <div className="p-3 text-xs" style={{ background: theme.bg, borderTop: `1px solid ${theme.border}`, color: theme.textMuted }}>
            <p className="mb-1">💡 <strong>Tip:</strong> Click & drag to pan • Scroll to zoom • Double-click to reset</p>
          </div>
          <div className="p-4" style={{ borderTop: `1px solid ${theme.border}` }}>
            <h4 className="font-semibold mb-2" style={{ color: theme.text }}>{level.specs.title}</h4>
            <div className="space-y-1 text-sm" style={{ color: theme.textMuted }}>
              <p><strong>Dimensions:</strong> {level.specs.dimensions}</p>
              {level.specs.thickness && <p><strong>Thickness:</strong> {level.specs.thickness}</p>}
              {level.specs.height && <p><strong>Height:</strong> {level.specs.height}</p>}
              {level.specs.walls && <p><strong>Walls:</strong> {level.specs.walls}</p>}
              {level.specs.pitch && <p><strong>Pitch:</strong> {level.specs.pitch}</p>}
            </div>
            {level.specs.notes && level.specs.notes.length > 0 && (
              <div className="mt-3 pt-3" style={{ borderTop: `1px solid ${theme.border}` }}>
                <p className="text-xs font-semibold mb-1" style={{ color: theme.text }}>Notes:</p>
                <ul className="text-xs space-y-1" style={{ color: theme.textMuted }}>
                  {level.specs.notes.map((note, i) => (
                    <li key={i}>• {note}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
        );
}

export default ScopeViewer ;