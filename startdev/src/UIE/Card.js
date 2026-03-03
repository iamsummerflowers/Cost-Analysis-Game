import React from 'react';
import '../App.css';



function Card ({ children, className = "", hover = true }) {
  return (
      <div className={`bg-surface border border-main rounded-2xl p-6 ${hover ? 'hover:border-primary transition-all duration-300 hover:-translate-y-1' : ''} ${className}`}>
        {children}
      </div>
  );
}

export default Card ;