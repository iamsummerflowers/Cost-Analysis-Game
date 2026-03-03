import React from 'react';
import '../App.css';



function Modal ({ isOpen, onClose, children }) {
      React.useEffect(() => {
        const handleEscape = (e) => {
          if (e.key === 'Escape') onClose();
        };
        
        if (isOpen) {
          document.addEventListener('keydown', handleEscape);
          document.body.style.overflow = 'hidden';
        }
        
        return () => {
          document.removeEventListener('keydown', handleEscape);
          document.body.style.overflow = 'auto';
        };
      }, [isOpen, onClose]);
      
      if (!isOpen) return null;
      
      return (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={onClose}
          />
          <div className="relative bg-surface border border-main rounded-2xl max-w-4xl max-h-[90%] overflow-auto animate-fade-in-up">
            <button
              onClick={onClose}
              className="w-fit absolute top-4 right-4 text-muted hover:text-main text-2xl w-10 h-10 flex items-center justify-center rounded-full hover:bg-main/10 transition-colors"
              aria-label="Close modal"
            >
              ×
            </button>
              <div className="mx-auto">
                {children}
              </div>
          </div>
        </div>
  );
}

export default Modal ;