import React from 'react';
import '../App.css';



function SectionTitle({ children, subtitle, className = "" }) {
  return (
      <div className={`text-center mb-16 ${className}`}>
        <h2 className="font-display text-4xl md:text-5xl font-bold text-main mb-4">
          {children}
        </h2>
        {subtitle && (
          <p className="text-muted text-lg max-w-2xl mx-auto">
            {subtitle}
          </p>
        )}
      </div>
  );
}

export default SectionTitle;