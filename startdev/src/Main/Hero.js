import React from 'react';
import '../App.css';

import {defaultConfig} from '../Data/defaultConfig';

import Button from '../UIE/Button.js';


function Hero({ config = defaultConfig}) {
      const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      };
      
      return (
        <section className="xxbg-red-400 h-screen flex items-center justify-center relative overflow-hidden pt-20">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/5" />
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
          
          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-main mb-6 animate-fade-in-up">
              {config.hero_headline}
            </h1>
            <p className="text-xl md:text-2xl text-muted max-w-3xl mx-auto mb-10 animate-fade-in-up animate-delay-100">
              {config.hero_subhead}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animate-delay-200">
              <Button size="lg" onClick={() => scrollToSection('contact')}>
                {config.primary_cta_text}
              </Button>
              <Button variant="secondary" size="lg" onClick={() => scrollToSection('about')}>
                {config.secondary_cta_text}
              </Button>
            </div>
            
            <div className="mt-20 animate-fade-in-up animate-delay-300">
              <p className="text-muted text-sm mb-4">Trusted by industry leaders</p>
              <div className="flex flex-wrap justify-center gap-8 opacity-50">
                {['TechFlow', 'InnovateCo', 'GrowthStack', 'Elevate'].map((company) => (
                  <span key={company} className="w-fit font-display text-lg text-muted">{company}</span>
                ))}
              </div>
            </div>
          </div>
          
          <div className="absolute bottom- left-1/2 -translate-x-1/2 animate-bounce">
            <svg className="w-6 h-6 text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </section>
  );
}

export default Hero;