import React from 'react';
import '../App.css';



function Button({ children, variant = "primary", size = "md", className = "", ...props }) {
      const baseClasses = "w-fit font-display font-semibold rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-transparent";
      
      const variants = {
        primary: "bg-primary text-white hover:bg-primary-2 focus:ring-primary pulse-glow",
        secondary: "bg-transparent border-2 border-main text-main hover:border-primary hover:text-primary",
        ghost: "bg-transparent text-muted hover:text-primary"
      };
      
      const sizes = {
        sm: "px-4 py-2 text-sm",
        md: "px-6 py-3 text-base",
        lg: "px-8 py-4 text-lg"
      };
      
      return (
        <button 
          className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}
          {...props}
        >
          {children}
        </button>
  );
}

export default Button;