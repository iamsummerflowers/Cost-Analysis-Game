import React from 'react';

import { useState, useEffect, useMemo } from "react";

import '../App.css';

import {ASSEMBLIES} from '../Data/Assemblies.js';
import {Icons} from '../Data/Icons.js';
import {MATERIALS_CATALOG} from '../Data/MaterialsCatelog.js';


function EstimateSummary ({ theme, materialsData, level }) {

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



      const laborRate = 65; // Standard labor rate per hour
      
      const totals = useMemo(() => {
        let materialCost = 0;
        let totalLaborHours = 0;
        let indirectCost = 0;
        
        materialsData.forEach(mat => {
          const finalQty = applyWasteAndRounding(mat.quantity, mat.waste, mat.packSize || 1);
          const matCost = finalQty * mat.unitCost;
          materialCost += matCost;
          totalLaborHours += finalQty * (mat.laborHoursPerUnit || 0);
          // Indirect costs as percentage of material + labor for this item
          const itemLaborCost = (finalQty * (mat.laborHoursPerUnit || 0)) * laborRate;
          indirectCost += (matCost + itemLaborCost) * ((mat.indirectCostPercent || 0) / 100);
        });
        
        const laborCost = totalLaborHours * laborRate;
        const totalCost = materialCost + laborCost + indirectCost;
        
        return { materialCost, laborCost, indirectCost, totalLaborHours, totalCost };
      }, [materialsData]);

      const missingMaterials = useMemo(() => {
        const required = level?.requiredMaterials || [];
        return required.filter(req => !materialsData.find(m => m.id === req.materialId));
      }, [materialsData, level]);


      return (
        <div className="rounded-xl overflow-hidden" style={{ background: theme.surface, border: `1px solid ${theme.border}` }}>
          <div className="p-4" style={{ borderBottom: `1px solid ${theme.border}` }}>
            <h3 className="font-semibold font-mono" style={{ color: theme.text }}>Estimate Summary</h3>
          </div>
          <div className="p-4">
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="p-3 rounded-lg text-center" style={{ background: theme.bg }}>
                <div className="text-xl font-bold font-mono" style={{ color: theme.primary }}>
                  {materialsData.length}
                </div>
                <div className="text-xs" style={{ color: theme.textMuted }}>Line Items</div>
              </div>
              <div className="p-3 rounded-lg text-center" style={{ background: theme.bg }}>
                <div className="text-lg font-bold font-mono" style={{ color: theme.secondary }}>
                  {totals.totalLaborHours.toFixed(1)} hrs
                </div>
                <div className="text-xs" style={{ color: theme.textMuted }}>Total Labor</div>
              </div>
            </div>
            
            {/* Cost Breakdown */}
            <div className="space-y-2 p-3 rounded-lg mb-4" style={{ background: theme.bg }}>
              <div className="flex justify-between text-sm">
                <span style={{ color: theme.textMuted }}>Material Cost:</span>
                <span style={{ color: theme.text }}>{formatCurrency(totals.materialCost)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span style={{ color: theme.textMuted }}>Labor ({totals.totalLaborHours.toFixed(1)} hrs @ ${laborRate}/hr):</span>
                <span style={{ color: theme.text }}>{formatCurrency(totals.laborCost)}</span>
              </div>
              <div className="flex justify-between text-sm" style={{ borderTop: `1px solid ${theme.border}`, paddingTop: '8px' }}>
                <span style={{ color: theme.textMuted }}>Subtotal (Mat + Labor):</span>
                <span style={{ color: theme.text }}>{formatCurrency(totals.materialCost + totals.laborCost)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span style={{ color: theme.textMuted }}>Indirect Costs:</span>
                <span style={{ color: theme.warning }}>{formatCurrency(totals.indirectCost)}</span>
              </div>
              <div className="text-xs px-2 py-1 rounded" style={{ background: `${theme.warning}20`, color: theme.textMuted }}>
                🔧 Site supervision, equipment, permits, insurance, etc.
              </div>
              <div className="flex justify-between text-sm font-semibold pt-2" style={{ borderTop: `1px solid ${theme.border}`, color: theme.primary }}>
                <span>Total Estimate:</span>
                <span>{formatCurrency(totals.totalCost)}</span>
              </div>
            </div>
            
            {missingMaterials.length > 0 && (
              <div className="p-3 rounded-lg flex items-start gap-2" style={{ background: `${theme.warning}15` }}>
                <Icons.Warning />
                <div>
                  <div className="text-sm font-medium" style={{ color: theme.warning }}>Missing Materials</div>
                  <ul className="text-xs mt-1" style={{ color: theme.textMuted }}>
                    {missingMaterials.map(m => {
                      const mat = getMaterialById(m.materialId);
                      return <li key={m.materialId}>• {mat?.name || m.materialId}</li>;
                    })}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      );
    };

    // ============ ASSUMPTIONS LOG COMPONENT ============
    const AssumptionsLog = ({ theme, assumptions, onUpdateAssumptions, requiresAssumptions }) => {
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
              {requiresAssumptions && (
                <p className="text-xs mt-1" style={{ color: theme.warning }}>⚠️ This level requires documented assumptions</p>
              )}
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
                className="px-4 py-2 rounded-lg transition-colors"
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
                    <button onClick={() => removeAssumption(a.id)} style={{ color: theme.danger }}>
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

export default EstimateSummary ;