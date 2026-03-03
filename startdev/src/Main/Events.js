import React from 'react';
import '../App.css';

import {defaultConfig} from '../Data/defaultConfig';

import Button from '../UIE/Button.js';
import Card from '../UIE/Card.js';
import SectionTitle from '../UIE/SectionTitle.js';


function Events({ config = defaultConfig, isPage = false}) {
      const formatDate = (dateStr) => {
        const date = new Date(dateStr);
        return date.toLocaleDateString('en-US', { 
          month: 'short', 
          day: 'numeric', 
          year: 'numeric' 
        });
      };
      
      return (
        <section id="events" className={`${isPage ? 'pt-32' : 'py-24'}`}>
          {isPage && (
            <div className="relative overflow-hidden mb-24 h-96 flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/10" />
              <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-primary/15 rounded-full blur-3xl" />
              <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />
              <div className="relative z-10 text-center">
                <h1 className="font-display text-5xl md:text-6xl font-bold text-main mb-4 animate-fade-in-up">
                  Our Events
                </h1>
                <p className="text-muted text-lg md:text-xl animate-fade-in-up animate-delay-100">
                  Join us for amazing experiences and learning opportunities
                </p>
              </div>
            </div>
          )}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionTitle subtitle="Join us at our upcoming events and workshops">
              {isPage ? 'All Events' : 'Upcoming Events'}
            </SectionTitle>
            
            <div className="space-y-6">
              {config.events.map((event, index) => (
                <Card key={index} className="animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
                  <div className="flex flex-col md:flex-row md:items-center gap-6">
                    <div className="bg-primary/10 rounded-xl p-4 text-center md:w-32 flex-shrink-0">
                      <p className="text-primary font-display font-bold text-lg">
                        {formatDate(event.date)}
                      </p>
                    </div>
                    <div className="flex-grow">
                      <h3 className="font-display text-xl font-semibold text-main mb-1">
                        {event.title}
                      </h3>
                      <p className="text-muted text-sm mb-2 flex items-center gap-2">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        {event.location}
                      </p>
                      <p className="text-muted">
                        {event.description}
                      </p>
                    </div>
                    <Button variant="secondary" size="sm" className="flex-shrink-0">
                      RSVP
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>
  );
}

export default Events;