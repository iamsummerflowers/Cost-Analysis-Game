import React from 'react';
import { useState, useEffect, useCallback } from "react";

import '../App.css';

import {Icons} from '../Data/Icons.js';
import {MATERIALS_CATALOG} from '../Data/MaterialsCatelog.js';

import ScopeViewer from '../Main/ScopeViewer.js';
import TakeoffPanel from '../Main/TakeoffPanel.js';
import MaterialsBuilder from '../Main/MaterialsBuilder.js';
import EstimateSummary from '../Main/EstimateSummary.js';
import AssumptionsLog from '../Main/AssumptionsLog.js';
import SubmitAndScore from '../Main/SubmitAndScore.js';
import FeedbackReport from '../Main/FeedbackReport.js';



function GameShell({ theme, level, onBack, onComplete, completedLevels }) {
      const [takeoffData, setTakeoffData] = useState({});
      const [materialsData, setMaterialsData] = useState([]);
      const [assumptions, setAssumptions] = useState([]);
      const [scoreResult, setScoreResult] = useState(null);
      const [zoomLevel, setZoomLevel] = useState(100);
      const [showHints, setShowHints] = useState(false);

      // Auto-save progress
      useEffect(() => {
        const saveData = {
          levelId: level.id,
          takeoffData,
          materialsData,
          assumptions,
          timestamp: Date.now()
        };
        saveProgress({ ...loadProgress(), [`level_${level.id}`]: saveData });
      }, [takeoffData, materialsData, assumptions, level.id]);

      // Load saved progress
      useEffect(() => {
        const saved = loadProgress();
        if (saved?.[`level_${level.id}`]) {
          const { takeoffData: td, materialsData: md, assumptions: a } = saved[`level_${level.id}`];
          if (td) setTakeoffData(td);
          if (md) setMaterialsData(md);
          if (a) setAssumptions(a);
        }
      }, [level.id]);

      const calculateScore = useCallback(() => {
        let takeoffScore = 0;
        let materialsScore = 0;
        let costScore = 0;
        let qualityScore = 0;
        const variances = [];
        const tips = [];

        // Calculate takeoff accuracy (40 pts)
        level.takeoffItems.forEach(item => {
          const playerData = takeoffData[item.id];
          const playerQty = playerData?.quantity || 0;
          const playerUnit = playerData?.unit || item.expectedUnit;
          
          const variance = calculateVariance(playerQty, item.expectedQty);
          const unitMatch = playerUnit === item.expectedUnit;
          
          let tag = 'correct';
          if (!unitMatch) tag = 'unit error';
          else if (variance > 50) tag = 'missed scope';
          else if (variance > 25) tag = 'calculation error';
          else if (variance > 10) tag = 'minor variance';
          
          variances.push({
            item: item.name,
            actual: `${playerQty} ${playerUnit}`,
            expected: `${item.expectedQty} ${item.expectedUnit}`,
            variance,
            tag
          });

          if (unitMatch && variance <= item.tolerance) {
            takeoffScore += 40 / level.takeoffItems.length;
          } else if (unitMatch && variance <= item.tolerance * 2) {
            takeoffScore += 20 / level.takeoffItems.length;
          }
          
          if (!unitMatch) tips.push(`Check your units for ${item.name} - expected ${item.expectedUnit}`);
        });

        // Calculate materials completeness (35 pts)
        const requiredMaterials = level.requiredMaterials || [];
        requiredMaterials.forEach(req => {
          const playerMat = materialsData.find(m => m.id === req.materialId);
          const material = getMaterialById(req.materialId);
          
          if (playerMat) {
            const finalQty = applyWasteAndRounding(playerMat.quantity, playerMat.waste, playerMat.packSize || 1);
            const variance = calculateVariance(finalQty, req.expectedQty);
            
            let tag = 'correct';
            if (variance > 50) tag = 'wrong quantity';
            else if (variance > 25) tag = 'waste omission';
            else if (variance > 10) tag = 'rounding error';
            
            variances.push({
              item: material?.name || req.materialId,
              actual: finalQty,
              expected: req.expectedQty,
              variance,
              tag
            });

            if (variance <= req.tolerance) {
              materialsScore += 35 / requiredMaterials.length;
            } else if (variance <= req.tolerance * 2) {
              materialsScore += 17.5 / requiredMaterials.length;
            }
          } else {
            variances.push({
              item: material?.name || req.materialId,
              actual: 0,
              expected: req.expectedQty,
              variance: 100,
              tag: 'missing'
            });
            tips.push(`Don't forget to include ${material?.name || req.materialId}`);
          }
        });

        // Cost realism (20 pts) - based on total cost variance
        const expectedCost = requiredMaterials.reduce((sum, req) => {
          const mat = getMaterialById(req.materialId);
          return sum + (req.expectedQty * (mat?.unitCost || 0));
        }, 0);
        
        const actualCost = materialsData.reduce((sum, mat) => {
          const finalQty = applyWasteAndRounding(mat.quantity, mat.waste, mat.packSize || 1);
          return sum + (finalQty * mat.unitCost);
        }, 0);
        
        const costVariance = calculateVariance(actualCost, expectedCost);
        if (costVariance <= 10) costScore = 20;
        else if (costVariance <= 25) costScore = 15;
        else if (costVariance <= 50) costScore = 10;
        else costScore = 5;

        // Data quality (5 pts)
        const hasValidQuantities = Object.values(takeoffData).every(d => d?.quantity >= 0);
        const hasReasonableWaste = materialsData.every(m => m.waste >= 0 && m.waste <= 30);
        if (hasValidQuantities && hasReasonableWaste) qualityScore = 5;
        else if (hasValidQuantities || hasReasonableWaste) qualityScore = 3;
        
        if (!hasReasonableWaste) tips.push('Waste factors should typically be between 0-30%');

        const totalScore = Math.round(takeoffScore + materialsScore + costScore + qualityScore);

        setScoreResult({
          totalScore,
          breakdown: {
            takeoff: Math.round(takeoffScore),
            materials: Math.round(materialsScore),
            cost: Math.round(costScore),
            quality: Math.round(qualityScore)
          },
          variances,
          tips
        });
      }, [takeoffData, materialsData, level]);

      const handleReset = () => {
        setTakeoffData({});
        setMaterialsData([]);
        setAssumptions([]);
        setScoreResult(null);
      };

      const handleContinue = () => {
        onComplete(level.id);
      };

      // ============ HELPERS ============

      const saveProgress = (data) => {
        try {
          localStorage.setItem('costEngAcademy_progress', JSON.stringify(data));
        } catch (e) {
          console.error('Failed to save progress:', e);
        }
      };

      const loadProgress = () => {
        try {
          const saved = localStorage.getItem('costEngAcademy_progress');
          return saved ? JSON.parse(saved) : null;
        } catch (e) {
          console.error('Failed to load progress:', e);
          return null;
        }
      };

    const calculateVariance = (actual, expected) => {
      if (expected === 0) return actual === 0 ? 0 : 100;
      return Math.abs(((actual - expected) / expected) * 100);
    };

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

      return (
        <div className="py-6 px-4">
          <div className="max-w-[1200px] mx-auto">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <button
                  onClick={onBack}
                  className="w-fit p-2 rounded-lg transition-colors"
                  style={{ background: theme.surface, color: theme.textMuted }}
                >
                  <Icons.ArrowLeft />
                </button>
                <div>
                  <div className="w-fit flex items-center gap-2">
                    <span className="text-sm font-mono px-2 py-1 rounded" style={{ background: theme.surface, color: theme.textMuted }}>
                      Level {level.id}
                    </span>
                    <span className="text-sm px-2 py-1 rounded-full" style={{ 
                      background: level.difficulty === 'Beginner' ? `${theme.success}20` : level.difficulty === 'Intermediate' ? `${theme.warning}20` : `${theme.danger}20`,
                      color: level.difficulty === 'Beginner' ? theme.success : level.difficulty === 'Intermediate' ? theme.warning : theme.danger
                    }}>
                      {level.difficulty}
                    </span>
                  </div>
                  <h1 className="text-2xl font-bold font-mono mt-1" style={{ color: theme.text }}>{level.name}</h1>
                </div>
              </div>
              <button
                onClick={() => setShowHints(!showHints)}
                className="w-fit mx-20 flex items-center gap-2 px-4 py-2 rounded-lg transition-colors"
                style={{ background: showHints ? theme.primary : theme.surface, color: showHints ? '#fff' : theme.textMuted }}
              >
                <Icons.Info />
                Hints
              </button>
            </div>

            {/* Hints Panel */}
            {showHints && (
              <div className="mb-6 p-4 rounded-xl animate-fade-in" style={{ background: `${theme.primary}15`, border: `1px solid ${theme.primary}` }}>
                <h4 className="font-semibold mb-2" style={{ color: theme.primary }}>Hints</h4>
                <ul className="space-y-1">
                  {level.hints.map((hint, i) => (
                    <li key={i} className="w-fit text-sm flex items-start gap-2" style={{ color: theme.text }}>
                      <span className="w-fit" style={{ color: theme.primary }}>•</span> {hint}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Learning Goals */}
            <div className="mb-6 p-4 rounded-xl" style={{ background: theme.surface, border: `1px solid ${theme.border}` }}>
              <h4 className="font-semibold mb-2 flex items-center gap-2" style={{ color: theme.text }}>
                <Icons.Target />
                Learning Goals
              </h4>
              <div className="flex flex-wrap gap-2">
                {level.learningGoals.map((goal, i) => (
                  <span key={i} className="w-fit text-sm px-3 py-1 rounded-full" style={{ background: theme.bg, color: theme.textMuted }}>
                    {goal}
                  </span>
                ))}
              </div>
            </div>

            {/* Main Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Left Column */}
              <div className="space-y-6">
                <ScopeViewer 
                  theme={theme} 
                  level={level} 
                  zoomLevel={zoomLevel}
                  onZoomChange={setZoomLevel}
                />
                <TakeoffPanel 
                  theme={theme} 
                  level={level} 
                  takeoffData={takeoffData}
                  onUpdateTakeoff={setTakeoffData}
                />
              </div>

              {/* Right Column */}
              <div className="space-y-6">
                <MaterialsBuilder 
                  theme={theme} 
                  materialsData={materialsData}
                  onUpdateMaterials={setMaterialsData}
                />
                <EstimateSummary 
                  theme={theme} 
                  materialsData={materialsData}
                  level={level}
                />
                {level.requiresAssumptions && (
                  <AssumptionsLog 
                    theme={theme}
                    assumptions={assumptions}
                    onUpdateAssumptions={setAssumptions}
                    requiresAssumptions={level.requiresAssumptions}
                  />
                )}
                <SubmitAndScore 
                  theme={theme}
                  onSubmit={calculateScore}
                  onReset={handleReset}
                />
              </div>
            </div>
          </div>

          {/* Feedback Modal */}
          {scoreResult && (
            <FeedbackReport 
              theme={theme}
              scoreResult={scoreResult}
              level={level}
              onContinue={handleContinue}
              onRetry={() => setScoreResult(null)}
            />
          )}
        </div>
        );
}

export default GameShell;