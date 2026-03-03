import React from 'react';
import '../App.css';

import {defaultConfig} from '../Data/defaultConfig';

import Button from '../UIE/Button.js';
// import Card from '../UIE/Card.js';
import SectionTitle from '../UIE/SectionTitle.js';
import Modal from '../UIE/Modal.js';

function Media({ config = defaultConfig, isPage = false}) {
      const [selectedIndex, setSelectedIndex] = React.useState(null);
      
      React.useEffect(() => {
        const handleKeyDown = (e) => {
          if (selectedIndex === null) return;
          
          if (e.key === 'ArrowLeft') {
            e.preventDefault();
            setSelectedIndex(prev => prev === 0 ? config.media.length - 1 : prev - 1);
          } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            setSelectedIndex(prev => prev === config.media.length - 1 ? 0 : prev + 1);
          }
        };
        
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
      }, [selectedIndex, config.media.length]);
      
      const goToPrevious = () => {
        setSelectedIndex(prev => prev === 0 ? config.media.length - 1 : prev - 1);
      };
      
      const goToNext = () => {
        setSelectedIndex(prev => prev === config.media.length - 1 ? 0 : prev + 1);
      };
      
      const selectedMedia = selectedIndex !== null ? config.media[selectedIndex] : null;
      
      return (
        <section id="media" className={`bg-surface ${isPage ? 'pt-32' : 'py-24'}`}>
          {isPage && (
            <div className="relative overflow-hidden mb-24 h-96 flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/10" />
              <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-primary/15 rounded-full blur-3xl" />
              <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />
              <div className="relative z-10 text-center">
                <h1 className="font-display text-5xl md:text-6xl font-bold text-main mb-4 animate-fade-in-up">
                  Our Gallery
                </h1>
                <p className="text-muted text-lg md:text-xl animate-fade-in-up animate-delay-100">
                  Explore our work, events, and company culture
                </p>
              </div>
            </div>
          )}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
            <SectionTitle subtitle="Explore our work and company culture">
              {isPage ? 'Media Gallery' : 'Gallery'}
            </SectionTitle>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {config.media.map((item, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedIndex(index)}
                  className={`aspect-video rounded-2xl bg-gradient-to-br ${item.color} overflow-hidden relative group animate-fade-in-up`}
                  style={{ animationDelay: `${index * 100}ms` }}
                  aria-label={`View ${item.title}`}
                >
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-white font-display font-semibold">
                      {item.title}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
          
          <Modal isOpen={!!selectedMedia} onClose={() => setSelectedIndex(null)}>
            {selectedMedia && (
              <div className="p-8 relative">
                <div className={`aspect-video rounded-xl bg-gradient-to-br ${selectedMedia.color} mb-4 relative`}>
                  <button
                    onClick={goToPrevious}
                    className="w-fit absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/50 hover:bg-black/70 text-white flex items-center justify-center transition-all hover:scale-110"
                    aria-label="Previous image"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button
                    onClick={goToNext}
                    className="w-fit absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/50 hover:bg-black/70 text-white flex items-center justify-center transition-all hover:scale-110"
                    aria-label="Next image"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
                <h3 className="font-display text-2xl font-semibold text-main mb-2">
                  {selectedMedia.title}
                </h3>
                <p className="text-muted text-sm mb-6">
                  {selectedIndex + 1} of {config.media.length}
                </p>
                {/* <div className="flex gap-4">
                  <button
                    onClick={goToPrevious}
                    className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-2 transition-colors"
                    aria-label="Previous image"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    Previous
                  </button>
                  <button
                    onClick={goToNext}
                    className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-2 transition-colors"
                    aria-label="Next image"
                  >
                    Next
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div> */}
              </div>
            )}
          </Modal >
        </section>
  );
}

export default Media;