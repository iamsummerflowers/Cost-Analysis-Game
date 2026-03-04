import React from 'react';
import '../App.css';

import {THEMES} from '../Data/Themes.js';
import {Icons} from '../Data/Icons.js';




function Footer({ theme }) {
    return (
      <footer className="py-12 px-4" style={{ borderTop: `1px solid ${theme.border}` }}>
        <div className="max-w-[1200px] mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Icons.Calculator />
              <span className="font-bold font-mono" style={{ color: theme.text }}>Cost Engineering Academy</span>
            </div>
            <p className="text-sm" style={{ color: theme.textMuted }}>
              Educational tool for quantity takeoff and material estimation
            </p>
          </div>
                    <div className="mt-12 pt-8 border-t border-main text-center text-muted text-sm">
            © {new Date().getFullYear()} Cost Engineering Academy. All rights reserved.
          </div>
        </div>

      </footer>
          
    );
  }
  
  export default Footer;