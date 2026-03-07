import React from 'react';

import { useState, useEffect } from "react";

import '../App.css';

import {ASSEMBLIES} from '../Data/Assemblies.js';
import {Icons} from '../Data/Icons.js';
import {MATERIALS_CATALOG} from '../Data/MaterialsCatelog.js';


function MaterialsBuilder ({ theme, materialsData, onUpdateMaterials }) {

    // ============  HELPERS ============


    const getMaterialById = (id) => {
      for (const category of Object.values(MATERIALS_CATALOG)) {
        const material = category.find(m => m.id === id);
        if (material) return material;
      }
      return null;
    };

    const applyWasteAndRounding = (baseQty, wastePercent, packSize = 1) => {
      const withWaste = baseQty * (1 + wastePercent / 100);
      return Math.ceil(withWaste / packSize) * packSize;
    };


    const formatCurrency = (amount) => {
      return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
    };

    // ============  HELPERS ABOVE ============


      const [expandedCategory, setExpandedCategory] = useState('lumber');
      const [assemblyInputs, setAssemblyInputs] = useState({});

      const addMaterial = (material) => {
        const existing = materialsData.find(m => m.id === material.id);
        if (existing) {
          onUpdateMaterials(materialsData.map(m => 
            m.id === material.id ? { ...m, quantity: m.quantity + 1 } : m
          ));
        } else {
          onUpdateMaterials([...materialsData, { ...material, quantity: 1, waste: 0 }]);
        }
      };

      const updateMaterialQuantity = (id, quantity) => {
        onUpdateMaterials(materialsData.map(m => 
          m.id === id ? { ...m, quantity: Math.max(0, quantity) } : m
        ));
      };

      const updateMaterialWaste = (id, waste) => {
        const wasteNum = Math.max(0, Math.min(100, parseFloat(waste) || 0));
        onUpdateMaterials(materialsData.map(m => 
          m.id === id ? { ...m, waste: wasteNum } : m
        ));
      };

      const removeMaterial = (id) => {
        onUpdateMaterials(materialsData.filter(m => m.id !== id));
      };

      const applyAssembly = (assemblyId) => {
        const assembly = ASSEMBLIES[assemblyId];
        if (!assembly) return;
        
        const inputQty = assemblyInputs[assemblyId] || 0;
        if (inputQty <= 0) return;

        const newMaterials = [...materialsData];
        assembly.components.forEach(comp => {
          const material = getMaterialById(comp.materialId);
          if (!material) return;
          
          const baseQty = inputQty * comp.qtyPer;
          const withWaste = applyWasteAndRounding(baseQty, assembly.defaultWaste, material.packSize);
          
          const existing = newMaterials.find(m => m.id === material.id);
          if (existing) {
            existing.quantity += withWaste;
          } else {
            newMaterials.push({ ...material, quantity: withWaste, waste: assembly.defaultWaste });
          }
        });
        onUpdateMaterials(newMaterials);
        setAssemblyInputs({ ...assemblyInputs, [assemblyId]: 0 });
      };



      return (
        <div className="rounded-xl overflow-hidden" style={{ background: theme.surface, border: `1px solid ${theme.border}` }}>
          <div className="p-4" style={{ borderBottom: `1px solid ${theme.border}` }}>
            <h3 className="font-semibold font-mono" style={{ color: theme.text }}>Materials Builder</h3>
            <p className="text-sm mt-1" style={{ color: theme.textMuted }}>Build your estimate from components or assemblies</p>
          </div>
          
          {/* Assemblies Section */}
          <div className="p-4" style={{ borderBottom: `1px solid ${theme.border}` }}>
            <h4 className="text-sm font-semibold mb-3" style={{ color: theme.text }}>Quick Assemblies</h4>
            <div className="space-y-3">
              {Object.values(ASSEMBLIES).slice(0, 4).map(assembly => (
                <div key={assembly.id} className="p-3 rounded-lg" style={{ background: theme.bg }}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="w-fit text-sm font-medium" style={{ color: theme.text }}>{assembly.name}</span>
                    <span className="w-fit text-xs px-2 py-1 rounded" style={{ background: theme.surface, color: theme.textMuted }}>
                      {assembly.defaultWaste}% waste
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={assemblyInputs[assembly.id] || ''}
                      onChange={(e) => setAssemblyInputs({ ...assemblyInputs, [assembly.id]: parseFloat(e.target.value) || 0 })}
                      placeholder={`Enter ${assembly.inputUnit}`}
                      className="flex-1 px-3 py-2 rounded text-sm font-mono"
                      style={{ background: theme.surface, border: `1px solid ${theme.border}`, color: theme.text }}
                    />
                    <button
                      onClick={() => applyAssembly(assembly.id)}
                      className="w-fit px-4 py-2 rounded text-sm font-medium transition-colors"
                      style={{ background: theme.primary, color: '#fff' }}
                    >
                      Apply
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Materials Catalog */}
          <div className="p-4" style={{ borderBottom: `1px solid ${theme.border}` }}>
            <h4 className="text-sm font-semibold mb-3" style={{ color: theme.text }}>Materials Catalog</h4>
            <div className="flex flex-wrap gap-2 mb-3">
              {Object.keys(MATERIALS_CATALOG).map(category => (
                <button
                  key={category}
                  onClick={() => setExpandedCategory(category)}
                  className="w-fit px-3 py-1 rounded-full text-xs font-medium transition-colors capitalize"
                  style={{ 
                    background: expandedCategory === category ? theme.primary : theme.bg,
                    color: expandedCategory === category ? '#fff' : theme.textMuted
                  }}
                >
                  {category}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2 max-h-48 overflow-auto scrollbar-thin">
              {MATERIALS_CATALOG[expandedCategory]?.map(material => (
                <button
                  key={material.id}
                  onClick={() => addMaterial(material)}
                  className="p-2 rounded-lg text-left text-xs transition-colors"
                  style={{ background: theme.bg, color: theme.text }}
                >
                  <div className="font-medium truncate">{material.name}</div>
                  <div style={{ color: theme.textMuted }}>{formatCurrency(material.unitCost)}/{material.unit}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Selected Materials */}
          <div className="p-4">
            <h4 className="text-sm font-semibold mb-3" style={{ color: theme.text }}>
              Selected Materials ({materialsData.length})
            </h4>
            {materialsData.length === 0 ? (
              <p className="text-sm text-center py-4" style={{ color: theme.textMuted }}>
                No materials added yet. Use assemblies or add from catalog.
              </p>
            ) : (
              <div className="space-y-2 max-h-64 overflow-auto scrollbar-thin">
                {materialsData.map(material => {
                  const wasteWarning = material.waste > 30;
                  const finalQty = applyWasteAndRounding(material.quantity, material.waste, material.packSize || 1);
                  return (
                    <div key={material.id} className="p-3 rounded-lg" style={{ background: theme.bg }}>
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <div className="text-sm font-medium" style={{ color: theme.text }}>{material.name}</div>
                          <div className="text-xs" style={{ color: theme.textMuted }}>{material.unit}</div>
                        </div>
                        <button className="w-fit" onClick={() => removeMaterial(material.id)} style={{ color: theme.danger }}>
                          <Icons.X />
                        </button>
                      </div>
                      <div className="xbg-red-500 grid grid-cols-5 gap-2 items-center">
                        <div>
                          <label className="xbg-red-500 text-xs" style={{ color: theme.textMuted }}>Qty</label>
                          <input
                            type="number"
                            value={material.quantity}
                            onChange={(e) => updateMaterialQuantity(material.id, parseFloat(e.target.value) || 0)}
                            className="w-full px-2 py-1 rounded text-sm font-mono text-right"
                            style={{ background: theme.surface, border: `1px solid ${theme.border}`, color: theme.text }}
                          />
                        </div>
                        <div>
                          <label className="text-xs " style={{ color: wasteWarning ? theme.warning : theme.textMuted }}>
                            Waste %
                            {wasteWarning && <Icons.Warning />}
                          </label>
                          <input
                            type="number"
                            value={material.waste}
                            onChange={(e) => updateMaterialWaste(material.id, e.target.value)}
                            className="w-full px-2 py-1 rounded text-sm font-mono text-right"
                            style={{ 
                              background: theme.surface, 
                              border: `1px solid ${wasteWarning ? theme.warning : theme.border}`, 
                              color: theme.text 
                            }}
                          />
                        </div>
                        <div>
                          <label className="text-xs" style={{ color: theme.textMuted }}>Final</label>
                          <div className="px-2 py-1 rounded text-sm font-mono text-right font-semibold" style={{ color: theme.secondary }}>
                            {finalQty}
                          </div>
                        </div>
                        <div>
                          <label className="text-xs" style={{ color: theme.textMuted }}>Labor hrs</label>
                          <div className="px-2 py-1 rounded text-sm font-mono text-right font-semibold" style={{ color: theme.primary }}>
                            {(finalQty * (material.laborHoursPerUnit || 0)).toFixed(2)}
                          </div>
                        </div>
                        <div>
                          <label className="text-xs" style={{ color: theme.textMuted }}>Indirect %</label>
                          <div className="px-2 py-1 rounded text-sm font-mono text-right font-semibold" style={{ color: theme.warning }}>
                            {material.indirectCostPercent || 0}%
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
        );
}

export default MaterialsBuilder ;