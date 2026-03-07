import React from 'react';

import { useState, useEffect } from "react";

import '../App.css';

import {UNITS} from '../Data/Units.js';
import {Icons} from '../Data/Icons.js';


function TakeoffPanel ({ theme, level, takeoffData, onUpdateTakeoff }) {
      const [customItems, setCustomItems] = useState([]);
      
      const handleQuantityChange = (itemId, value) => {
        const numValue = parseFloat(value) || 0;
        onUpdateTakeoff({
          ...takeoffData,
          [itemId]: { ...takeoffData[itemId], quantity: numValue }
        });
      };

      const handleUnitChange = (itemId, unit) => {
        onUpdateTakeoff({
          ...takeoffData,
          [itemId]: { ...takeoffData[itemId], unit }
        });
      };

      const addCustomItem = () => {
        const newId = `custom_${Date.now()}`;
        setCustomItems([...customItems, { id: newId, name: 'Custom Item' }]);
        onUpdateTakeoff({
          ...takeoffData,
          [newId]: { quantity: 0, unit: 'EA' }
        });
      };

      const removeCustomItem = (itemId) => {
        setCustomItems(customItems.filter(item => item.id !== itemId));
        const newData = { ...takeoffData };
        delete newData[itemId];
        onUpdateTakeoff(newData);
      };

      return (
        <div className="rounded-xl overflow-hidden" style={{ background: theme.surface, border: `1px solid ${theme.border}` }}>
          <div className="xxbg-red-400 p-4" style={{ borderBottom: `1px solid ${theme.border}` }}>
            <h3 className="font-semibold font-mono" style={{ color: theme.text }}>Quantity Takeoff</h3>
            <p className="text-sm mt-1" style={{ color: theme.textMuted }}>Enter measurements from the scope</p>
          </div>
          <div className="p-4 space-y-4">
            {level.takeoffItems.map((item) => (
              <div key={item.id} className="space-y-2">
                <label className="text-sm font-medium" style={{ color: theme.text }}>{item.name}</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    value={takeoffData[item.id]?.quantity || ''}
                    onChange={(e) => handleQuantityChange(item.id, e.target.value)}
                    placeholder="0"
                    className="w-fit flex-1 px-3 py-2 rounded-lg font-mono text-right"
                    style={{ background: theme.bg, border: `1px solid ${theme.border}`, color: theme.text }}
                  />
                  <select
                    value={takeoffData[item.id]?.unit || item.expectedUnit}
                    onChange={(e) => handleUnitChange(item.id, e.target.value)}
                    className="w-fit px-3 py-2 rounded-lg font-mono"
                    style={{ background: theme.bg, border: `1px solid ${theme.border}`, color: theme.text }}
                  >
                    {UNITS.map(unit => (
                      <option key={unit} value={unit}>{unit}</option>
                    ))}
                  </select>
                </div>
              </div>
            ))}
            {customItems.map((item) => (
              <div key={item.id} className="xw-fit space-y-2 animate-fade-in">
                <div className="xw-fit flex items-center justify-between">
                  <input
                    type="text"
                    defaultValue={item.name}
                    className="text-sm font-medium bg-transparent border-none"
                    style={{ color: theme.text }}
                  />
                  <button className="w-fit my-2" onClick={() => removeCustomItem(item.id)} style={{ color: theme.danger }}>
                    <Icons.Trash />
                  </button>
                </div>
                <div className="flex gap-2">
                  <input
                    type="number"
                    value={takeoffData[item.id]?.quantity || ''}
                    onChange={(e) => handleQuantityChange(item.id, e.target.value)}
                    placeholder="0"
                    className="w-fit flex-1 px-3 py-2 rounded-lg font-mono text-right"
                    style={{ background: theme.bg, border: `1px solid ${theme.border}`, color: theme.text }}
                  />
                  <select
                    value={takeoffData[item.id]?.unit || 'EA'}
                    onChange={(e) => handleUnitChange(item.id, e.target.value)}
                    className="w-fit px-3 py-2 rounded-lg font-mono"
                    style={{ background: theme.bg, border: `1px solid ${theme.border}`, color: theme.text }}
                  >
                    {UNITS.map(unit => (
                      <option key={unit} value={unit}>{unit}</option>
                    ))}
                  </select>
                </div>
              </div>
            ))}
            <button
              onClick={addCustomItem}
              className="w-full py-2 rounded-lg flex items-center justify-center gap-2 transition-colors"
              style={{ border: `1px dashed ${theme.border}`, color: theme.textMuted }}
            >
              <Icons.Plus />
              Add Custom Item
            </button>
          </div>
        </div>
        );
}

export default TakeoffPanel ;