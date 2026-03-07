import React from 'react';

import { useState, useEffect } from "react";

import '../App.css';

import {Icons} from '../Data/Icons.js';

function SubmitAndScore ({ theme, onSubmit, onReset }) {

      return (
      <div className="flex gap-3">
        <button
          onClick={onReset}
          className="flex-1 py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors"
          style={{ background: theme.surface, border: `1px solid ${theme.border}`, color: theme.text }}
        >
          <Icons.Refresh />
          Reset
        </button>
        <button
          onClick={onSubmit}
          className="flex-1 py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors"
          style={{ background: theme.primary, color: '#fff' }}
        >
          <Icons.Check />
          Submit Estimate
        </button>
      </div>
        );
}

export default SubmitAndScore ;